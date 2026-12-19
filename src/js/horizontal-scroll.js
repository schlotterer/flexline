// Horizontal Scroll block behaviour - front-end + block-editor compatible

import { getHttpMediaUrl } from './media-url';

function isBlockEditor() {
	return (
		typeof wp !== 'undefined' &&
		wp.data &&
		typeof wp.data.select === 'function' &&
		wp.data.select('core/block-editor') !== undefined
	);
}

let editorDragActive = false;
let editorReinitTimeout = null;
let editorReinitRaf = null;

function getOwnerDocument(node) {
	return node?.ownerDocument || document;
}

// Runtime may execute inside the editor iframe or the front-end document.
// Resolve DOM APIs from each scroller so timers/observers bind to the right window.
function getOwnerWindow(node) {
	const doc = getOwnerDocument(node);
	return doc.defaultView || window;
}

function getRootDocument(root) {
	if (root?.nodeType === 9) {
		return root;
	}
	return root?.ownerDocument || document;
}

function getRootWindow(root) {
	const doc = getRootDocument(root);
	return doc.defaultView || window;
}

function queryScrollerElements(root, selector) {
	const searchRoot = root || document;
	const found = Array.from(searchRoot.querySelectorAll(selector));
	if (
		searchRoot.nodeType === 1 &&
		typeof searchRoot.matches === 'function' &&
		searchRoot.matches(selector)
	) {
		found.unshift(searchRoot);
	}
	return found;
}

function isScrollerElement(root) {
	return (
		root?.nodeType === 1 &&
		root.classList &&
		(root.classList.contains('is-style-horizontal-scroll') ||
			!!getScrollerWrapper(root))
	);
}

function requestFrame(node, callback) {
	const win = getOwnerWindow(node);
	const raf = win.requestAnimationFrame || window.requestAnimationFrame;
	if (typeof raf === 'function') {
		return raf.call(win, callback);
	}
	return win.setTimeout(() => {
		const perf = win.performance || performance;
		callback(perf.now());
	}, 16);
}

function cancelFrame(node, frameId) {
	const win = getOwnerWindow(node);
	const cancel =
		win.cancelAnimationFrame ||
		window.cancelAnimationFrame ||
		win.clearTimeout ||
		clearTimeout;
	cancel.call(win, frameId);
}

function isEditorDraggingBlocks() {
	if (!isBlockEditor()) {
		return false;
	}

	const blockEditor = wp.data.select('core/block-editor');
	if (!blockEditor || typeof blockEditor.isDraggingBlocks !== 'function') {
		return false;
	}

	try {
		return !!blockEditor.isDraggingBlocks();
	} catch {
		return false;
	}
}

function getScrollerWrapper(scroller) {
	const parent = scroller && scroller.parentNode;
	if (
		parent &&
		parent.classList &&
		parent.classList.contains('horizontal-scroll-wrapper')
	) {
		return parent;
	}
	return null;
}

const PREV_ICON_SVG =
	'<span class="material-symbols-outlined">' +
	'<svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 -960 960 960" width="24">' +
	'<path fill="currentColor" d="M560-240 320-480l240-240 56 56-184 184 184 184-56 56Z"/></svg></span>';

const NEXT_ICON_SVG =
	'<span class="material-symbols-outlined">' +
	'<svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 -960 960 960" width="24">' +
	'<path fill="currentColor" d="M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z"/></svg></span>';

const PAUSE_ICON_SVG =
	'<span class="material-symbols-outlined">' +
	'<svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 -960 960 960" width="24">' +
	'<path fill="currentColor" d="M280-240v-480h80v480h-80Zm320 0v-480h80v480h-80Z"/></svg></span>';

const PLAY_ICON_SVG =
	'<span class="material-symbols-outlined">' +
	'<svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 -960 960 960" width="24">' +
	'<path fill="currentColor" d="M320-720v480l400-240-400-240Z"/></svg></span>';

function smoothScrollTo(scroller, targetScrollLeft, duration) {
	const win = getOwnerWindow(scroller);
	const start = scroller.scrollLeft;
	const distance = targetScrollLeft - start;
	const perf = win.performance || performance;
	const startTime = perf.now();

	function step(currentTime) {
		const elapsed = currentTime - startTime;
		const progress = Math.min(elapsed / duration, 1);
		scroller.scrollLeft = start + distance * easeInOutQuad(progress);

		if (progress < 1) {
			requestFrame(scroller, step);
		}
	}

	function easeInOutQuad(t) {
		return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
	}

	requestFrame(scroller, step);
}

function scrollToNext(scroller) {
	const epsilon = 5;
	const durationAttr = scroller.getAttribute('data-scroll-speed');
	const duration = durationAttr ? parseInt(durationAttr, 10) : 600;

	const current = scroller.scrollLeft;
	let target = current;

	const items = Array.from(scroller.children);
	for (const item of items) {
		const itemStart = item.offsetLeft;
		if (itemStart > current + epsilon) {
			target = itemStart;
			break;
		}
	}
	smoothScrollTo(scroller, target, duration);
}

function scrollToPrev(scroller) {
	const epsilon = 5;
	const duration = parseInt(
		scroller.getAttribute('data-scroll-speed') || '600',
		10
	);
	const items = Array.from(scroller.children);
	const current = scroller.scrollLeft;

	const prevOffsets = items
		.map((item) => item.offsetLeft)
		.filter((offset) => offset + epsilon < current);

	const target = prevOffsets.length
		? Math.max(...prevOffsets)
		: scroller.scrollWidth - scroller.offsetWidth;

	smoothScrollTo(scroller, target, duration);
}

function getRealSlides(scroller) {
	return Array.from(scroller.children).filter(
		(el) => !el.classList.contains('cloned-slide')
	);
}

function getLoopMetrics(scroller) {
	const realSlides = getRealSlides(scroller);
	if (!realSlides.length) {
		return null;
	}

	const realWidth = realSlides.reduce(
		(sum, slide) => sum + slide.offsetWidth,
		0
	);

	return {
		realSlides,
		realWidth,
		start: realSlides[0].offsetLeft,
		end: realSlides[0].offsetLeft + realWidth,
	};
}

function setLoopStart(scroller, force = false) {
	const metrics = getLoopMetrics(scroller);
	if (!metrics || !metrics.realWidth) {
		return;
	}

	const target = metrics.start + 1;
	const previousTarget = scroller._loopStartTarget;
	const stillAtPreviousStart =
		previousTarget === undefined ||
		Math.abs(scroller.scrollLeft - previousTarget) <= 4;

	if (force || stillAtPreviousStart) {
		scroller.scrollLeft = target;
		scroller._loopStartTarget = target;
		if (scroller._updateRangeDots) {
			scroller._updateRangeDots();
		}
	}
}

function scheduleEditorLoopStartCorrection(scroller) {
	if (!isBlockEditor()) {
		return;
	}

	const win = getOwnerWindow(scroller);
	const correct = () => {
		if (
			scroller.dataset.loopInitialised === 'true' &&
			scroller.classList.contains('horizontal-scroller-loop')
		) {
			setLoopStart(scroller);
		}
	};

	// Editor iframe layout can settle after runtime init. Re-check the start
	// offset after paint and after late-loading images without changing FE.
	requestFrame(scroller, () => requestFrame(scroller, correct));
	win.setTimeout(correct, 250);
	win.setTimeout(correct, 750);
	getLoopMetrics(scroller)?.realSlides.forEach((slide) => {
		slide.querySelectorAll('img').forEach((img) => {
			if (!img.complete) {
				img.addEventListener('load', correct, { once: true });
				img.addEventListener('error', correct, { once: true });
			}
		});
	});
}

function maybeRandomizeSlidesOnLoad(scroller) {
	if (isBlockEditor()) {
		return;
	}

	if (scroller.dataset.randomizedOnLoad === 'true') {
		return;
	}

	if (!scroller.classList.contains('horizontal-scroller-randomize')) {
		return;
	}

	const hasClones = Array.from(scroller.children).some((el) =>
		el.classList.contains('cloned-slide')
	);
	if (hasClones) {
		return;
	}

	const realSlides = getRealSlides(scroller);
	if (realSlides.length <= 1) {
		scroller.dataset.randomizedOnLoad = 'true';
		return;
	}

	const shuffled = realSlides.slice();
	for (let i = shuffled.length - 1; i > 0; i -= 1) {
		const j = Math.floor(Math.random() * (i + 1));
		const tmp = shuffled[i];
		shuffled[i] = shuffled[j];
		shuffled[j] = tmp;
	}

	const frag = getOwnerDocument(scroller).createDocumentFragment();
	shuffled.forEach((slide) => frag.appendChild(slide));
	scroller.appendChild(frag);
	scroller.dataset.randomizedOnLoad = 'true';
}

function setupInfiniteLoop(scroller) {
	if (scroller.dataset.loopInitialised === 'true') {
		return;
	}

	if (!scroller.classList.contains('horizontal-scroller-loop')) {
		return;
	}

	scroller.style.visibility = 'hidden';
	const realSlides = getRealSlides(scroller);
	if (!realSlides.length) {
		return;
	}

	const makeClone = (el) => {
		const c = el.cloneNode(true);
		c.classList.add('cloned-slide');
		return c;
	};
	const frontClones = realSlides.map(makeClone);
	const backClones = realSlides.map(makeClone);

	frontClones
		.slice()
		.reverse()
		.forEach((c) => scroller.insertBefore(c, scroller.firstChild));
	backClones.forEach((c) => scroller.appendChild(c));

	requestFrame(scroller, () => {
		setLoopStart(scroller, true);
		scroller.style.visibility = '';

		if (scroller._loopScrollHandler) {
			scroller.removeEventListener('scroll', scroller._loopScrollHandler);
		}

		scroller._loopScrollHandler = () => {
			const metrics = getLoopMetrics(scroller);
			if (!metrics || !metrics.realWidth) {
				return;
			}
			const s = scroller.scrollLeft;
			if (s < metrics.start) {
				scroller.scrollLeft = s + metrics.realWidth;
			} else if (s >= metrics.end) {
				scroller.scrollLeft = s - metrics.realWidth;
			}
		};
		scroller.addEventListener('scroll', scroller._loopScrollHandler, {
			passive: true,
		});
		scheduleEditorLoopStartCorrection(scroller);
	});

	scroller.dataset.loopInitialised = 'true';
}

function ensureWrapper(scroller) {
	if (!scroller.parentNode) {
		return scroller;
	}

	const existingWrapper = getScrollerWrapper(scroller);
	if (existingWrapper) {
		return existingWrapper;
	}

	if (isBlockEditor() && editorDragActive) {
		return scroller.parentNode || scroller;
	}

	const parent = scroller.parentNode;
	if (!parent || typeof parent.insertBefore !== 'function') {
		return scroller;
	}
	if (typeof parent.contains === 'function' && !parent.contains(scroller)) {
		return scroller;
	}

	const wrapper = getOwnerDocument(scroller).createElement('div');
	wrapper.classList.add('horizontal-scroll-wrapper');
	wrapper.style.position = 'relative';
	try {
		parent.insertBefore(wrapper, scroller);
		wrapper.appendChild(scroller);
	} catch {
		if (wrapper.parentNode) {
			wrapper.remove();
		}
		return scroller;
	}
	return getScrollerWrapper(scroller) || scroller;
}

function removeWrapper(scroller) {
	const parent = getScrollerWrapper(scroller);
	if (!parent) {
		return;
	}
	const grandParent = parent.parentNode;
	if (!grandParent || typeof grandParent.insertBefore !== 'function') {
		return;
	}
	if (
		typeof grandParent.contains === 'function' &&
		!grandParent.contains(parent)
	) {
		return;
	}
	try {
		grandParent.insertBefore(scroller, parent);
	} catch {
		return;
	}
	if (parent.parentNode === grandParent) {
		parent.remove();
	}
}

function clearAutoScrollRuntime(scroller) {
	if (scroller._autoScrollInterval) {
		(
			scroller._autoIntervalWindow || getOwnerWindow(scroller)
		).clearInterval(scroller._autoScrollInterval);
		scroller._autoScrollInterval = null;
		scroller._autoIntervalWindow = null;
	}

	if (scroller._autoVisibilityObserver) {
		scroller._autoVisibilityObserver.disconnect();
		scroller._autoVisibilityObserver = null;
	}

	if (scroller._mouseEnterHandler) {
		scroller.removeEventListener('mouseenter', scroller._mouseEnterHandler);
		scroller._mouseEnterHandler = null;
	}

	if (scroller._mouseLeaveHandler) {
		scroller.removeEventListener('mouseleave', scroller._mouseLeaveHandler);
		scroller._mouseLeaveHandler = null;
	}
}

function clearDotsRuntime(scroller) {
	if (scroller._dotsScrollHandler) {
		scroller.removeEventListener('scroll', scroller._dotsScrollHandler);
		scroller._dotsScrollHandler = null;
	}
	if (scroller._dotsResizeHandler) {
		(
			scroller._dotsResizeWindow || getOwnerWindow(scroller)
		).removeEventListener('resize', scroller._dotsResizeHandler);
		scroller._dotsResizeHandler = null;
		scroller._dotsResizeWindow = null;
	}
	delete scroller._updateRangeDots;
}

function clearControlContainers(scroller) {
	const wrapper = getScrollerWrapper(scroller);
	if (!wrapper) {
		return;
	}
	wrapper
		.querySelectorAll(
			'.horizontal-scroller-nav-buttons, .horizontal-scroller-side-buttons, .horizontal-scroller-range-dots'
		)
		.forEach((el) => el.remove());
}

function applyButtonSize(button, iconHeightPx) {
	const clamped = Math.min(
		100,
		Math.max(8, parseInt(iconHeightPx || 18, 10))
	);
	const buttonSize = Math.max(24, clamped + 12);
	button.style.width = `${buttonSize}px`;
	button.style.height = `${buttonSize}px`;
	return clamped;
}

function setButtonIcon(button, iconUrl, fallbackSvg, iconLabel, iconHeightPx) {
	if (!button) {
		return;
	}
	const clampedIconHeight = applyButtonSize(button, iconHeightPx);

	const doc = getOwnerDocument(button);
	const url = getHttpMediaUrl(iconUrl, doc.baseURI);
	button.replaceChildren();
	if (url) {
		const img = doc.createElement('img');
		img.className = 'horizontal-scroller-custom-icon';
		img.src = url.href;
		img.alt = iconLabel;
		img.style.width = `${clampedIconHeight}px`;
		img.style.height = `${clampedIconHeight}px`;
		button.appendChild(img);
		return;
	}
	button.innerHTML = fallbackSvg;
	const svg = button.querySelector('svg');
	if (svg) {
		svg.style.width = `${clampedIconHeight}px`;
		svg.style.height = `${clampedIconHeight}px`;
	}
}

function resolveRangeDotsColor(scroller) {
	const colorByClass = [
		['scroller-dots-color-black', 'var(--wp--preset--color--contrast)'],
		['scroller-dots-color-gray', 'var(--wp--preset--color--neutral)'],
		['scroller-dots-color-primary', 'var(--wp--preset--color--primary)'],
		[
			'scroller-dots-color-secondary',
			'var(--wp--preset--color--secondary)',
		],
		[
			'scroller-dots-color-alternate',
			'var(--wp--preset--color--alternate)',
		],
		['scroller-dots-color-default', 'var(--wp--preset--color--base)'],
		['scroller-dots-color-white', 'var(--wp--preset--color--base)'],
	];

	const explicit = colorByClass.find(([className]) =>
		scroller.classList.contains(className)
	);
	if (explicit) {
		return explicit[1];
	}

	return 'var(--wp--preset--color--base)';
}

function updateRangeDots(scroller, dotsContainer) {
	if (!dotsContainer) {
		return;
	}

	const realSlides = getRealSlides(scroller);
	const dots = Array.from(dotsContainer.children);
	if (!realSlides.length || dots.length !== realSlides.length) {
		return;
	}

	const viewStart = scroller.scrollLeft;
	const viewEnd = viewStart + scroller.clientWidth;
	realSlides.forEach((slide, index) => {
		const dot = dots[index];
		const slideStart = slide.offsetLeft;
		const slideEnd = slideStart + slide.offsetWidth;
		const isVisible = slideEnd > viewStart + 1 && slideStart < viewEnd - 1;
		if (isVisible) {
			dot.classList.add('is-visible');
		} else {
			dot.classList.remove('is-visible');
		}
	});
}

function setupRangeDots(scroller, parentNode, isInline, onDotClick) {
	const showDots = scroller.classList.contains(
		'horizontal-scroller-show-dots'
	);
	if (!showDots) {
		return;
	}

	const realSlides = getRealSlides(scroller);
	if (!realSlides.length) {
		return;
	}

	const doc = getOwnerDocument(scroller);
	const win = getOwnerWindow(scroller);
	const dotsContainer = doc.createElement('div');
	dotsContainer.classList.add('horizontal-scroller-range-dots');
	dotsContainer.style.color = resolveRangeDotsColor(scroller);
	realSlides.forEach((slide, index) => {
		const dot = doc.createElement('button');
		dot.type = 'button';
		dot.classList.add('horizontal-scroller-range-dot');
		dot.setAttribute('aria-label', `Scroll to item ${index + 1}`);
		dot.setAttribute('data-slide-index', `${index}`);
		dot.addEventListener('click', () => {
			if (typeof onDotClick === 'function') {
				onDotClick(slide);
			}
		});
		dotsContainer.appendChild(dot);
	});
	if (isInline) {
		dotsContainer.classList.add('is-inline');
	}
	parentNode.appendChild(dotsContainer);

	const update = () => updateRangeDots(scroller, dotsContainer);
	scroller._updateRangeDots = update;
	scroller._dotsScrollHandler = update;
	scroller._dotsResizeHandler = update;
	scroller.addEventListener('scroll', scroller._dotsScrollHandler, {
		passive: true,
	});
	win.addEventListener('resize', scroller._dotsResizeHandler);
	scroller._dotsResizeWindow = win;
	requestFrame(scroller, update);
}

function setupScrollerButtons(scroller) {
	if (!scroller.dataset.classObserverAttached && isBlockEditor()) {
		const Observer =
			getOwnerWindow(scroller).MutationObserver ||
			window.MutationObserver;
		if (Observer) {
			new Observer(() => setupScrollerButtons(scroller)).observe(
				scroller,
				{
					attributes: true,
					attributeFilter: ['class'],
				}
			);
			scroller.dataset.classObserverAttached = 'true';
		}
	}

	if (isBlockEditor() && editorDragActive) {
		teardownScrollerRuntime(scroller);
		return;
	}

	const wrapper = ensureWrapper(scroller);
	if (!wrapper || wrapper === scroller) {
		return;
	}

	const win = getOwnerWindow(scroller);

	clearAutoScrollRuntime(scroller);
	clearDotsRuntime(scroller);
	clearControlContainers(scroller);

	const hasNav = scroller.classList.contains(
		'horizontal-scroller-navigation'
	);
	const autoEnabled = scroller.classList.contains('horizontal-scroller-auto');
	const showPause =
		autoEnabled &&
		!scroller.classList.contains('horizontal-scroller-hide-pause-button');
	const useSideButtons = scroller.classList.contains(
		'horizontal-scroller-buttons-sides'
	);
	const showDots = scroller.classList.contains(
		'horizontal-scroller-show-dots'
	);
	const hasBottomNavButtons = (!useSideButtons && hasNav) || showPause;
	const hasAnyControls = hasNav || showPause || showDots;

	scroller._isPaused = false;

	const startAutoScroll = () => {
		if (!autoEnabled || scroller._autoScrollInterval) {
			return;
		}
		const intervalDur = parseInt(
			scroller.getAttribute('data-scroll-interval') || '4000',
			10
		);
		scroller._autoScrollInterval = win.setInterval(
			() => scrollToNext(scroller),
			intervalDur
		);
		scroller._autoIntervalWindow = win;
	};

	const stopAutoScroll = () => {
		if (scroller._autoScrollInterval) {
			(scroller._autoIntervalWindow || win).clearInterval(
				scroller._autoScrollInterval
			);
			scroller._autoScrollInterval = null;
			scroller._autoIntervalWindow = null;
		}
	};

	const resetAutoScrollTimer = () => {
		if (!autoEnabled) {
			return;
		}
		stopAutoScroll();
		if (!scroller._isPaused) {
			startAutoScroll();
		}
	};

	if (autoEnabled) {
		if (scroller.classList.contains('scroller-pause-on-hover')) {
			scroller._mouseEnterHandler = () => stopAutoScroll();
			scroller._mouseLeaveHandler = () => {
				if (!scroller._isPaused) {
					startAutoScroll();
				}
			};
			scroller.addEventListener(
				'mouseenter',
				scroller._mouseEnterHandler
			);
			scroller.addEventListener(
				'mouseleave',
				scroller._mouseLeaveHandler
			);
		}

		if (!win.IntersectionObserver) {
			startAutoScroll();
		} else {
			scroller._autoVisibilityObserver = new win.IntersectionObserver(
				(entries) => {
					entries.forEach((entry) => {
						if (entry.isIntersecting) {
							startAutoScroll();
						}
					});
				},
				{ threshold: 0.3 }
			);
			scroller._autoVisibilityObserver.observe(scroller);
		}
	}

	if (!hasAnyControls) {
		return;
	}

	const doc = getOwnerDocument(scroller);
	const dotsInline =
		scroller.classList.contains('horizontal-scroller-dots-inline') &&
		hasBottomNavButtons;

	const prevIconUrl = scroller.getAttribute('data-icon-prev-url') || '';
	const nextIconUrl = scroller.getAttribute('data-icon-next-url') || '';
	const pauseIconUrl = scroller.getAttribute('data-icon-pause-url') || '';
	const buttonIconHeight = Math.min(
		100,
		Math.max(
			8,
			parseInt(
				scroller.getAttribute('data-button-icon-height') || '18',
				10
			)
		)
	);
	const pauseIconHeight = Math.min(
		100,
		Math.max(
			8,
			parseInt(
				scroller.getAttribute('data-pause-icon-height') ||
					`${buttonIconHeight}`,
				10
			)
		)
	);

	const buildPrevButton = () => {
		const btn = doc.createElement('button');
		btn.classList.add(
			'is-horizontal-scroll-btn',
			'is-horizontal-scroll-prev'
		);
		btn.setAttribute('aria-label', 'Scroll to previous item');
		setButtonIcon(
			btn,
			prevIconUrl,
			PREV_ICON_SVG,
			'Previous',
			buttonIconHeight
		);
		btn.addEventListener('click', () => {
			scrollToPrev(scroller);
			resetAutoScrollTimer();
		});
		return btn;
	};

	const buildNextButton = () => {
		const btn = doc.createElement('button');
		btn.classList.add(
			'is-horizontal-scroll-btn',
			'is-horizontal-scroll-next'
		);
		btn.setAttribute('aria-label', 'Scroll to next item');
		setButtonIcon(
			btn,
			nextIconUrl,
			NEXT_ICON_SVG,
			'Next',
			buttonIconHeight
		);
		btn.addEventListener('click', () => {
			scrollToNext(scroller);
			resetAutoScrollTimer();
		});
		return btn;
	};

	const buildPauseButton = () => {
		const btn = doc.createElement('button');
		btn.classList.add(
			'is-horizontal-scroll-btn',
			'is-horizontal-scroll-pause'
		);
		btn.setAttribute('aria-label', 'Pause auto-scroll');
		setButtonIcon(
			btn,
			pauseIconUrl,
			PAUSE_ICON_SVG,
			'Pause',
			pauseIconHeight
		);
		btn.addEventListener('click', () => {
			scroller._isPaused = !scroller._isPaused;
			btn.setAttribute(
				'aria-label',
				scroller._isPaused ? 'Resume auto-scroll' : 'Pause auto-scroll'
			);
			if (scroller._isPaused) {
				setButtonIcon(btn, '', PLAY_ICON_SVG, 'Play', pauseIconHeight);
				stopAutoScroll();
			} else {
				setButtonIcon(
					btn,
					pauseIconUrl,
					PAUSE_ICON_SVG,
					'Pause',
					pauseIconHeight
				);
				resetAutoScrollTimer();
			}
		});
		return btn;
	};

	if (hasBottomNavButtons) {
		const navContainer = doc.createElement('div');
		navContainer.classList.add('horizontal-scroller-nav-buttons');
		navContainer.style.position = 'absolute';
		navContainer.style.display = 'flex';
		navContainer.style.gap = '4px';
		navContainer.style.pointerEvents = 'auto';

		if (!useSideButtons && hasNav) {
			navContainer.appendChild(buildPrevButton());
		}
		if (showPause) {
			navContainer.appendChild(buildPauseButton());
		}
		if (!useSideButtons && hasNav) {
			navContainer.appendChild(buildNextButton());
		}
		if (showDots && dotsInline) {
			setupRangeDots(scroller, navContainer, true, (slide) => {
				const duration = parseInt(
					scroller.getAttribute('data-scroll-speed') || '600',
					10
				);
				smoothScrollTo(scroller, slide.offsetLeft, duration);
				resetAutoScrollTimer();
			});
		}
		wrapper.appendChild(navContainer);
	}

	if (showDots && !dotsInline) {
		setupRangeDots(scroller, wrapper, false, (slide) => {
			const duration = parseInt(
				scroller.getAttribute('data-scroll-speed') || '600',
				10
			);
			smoothScrollTo(scroller, slide.offsetLeft, duration);
			resetAutoScrollTimer();
		});
	}

	if (useSideButtons && hasNav) {
		const sideButtons = doc.createElement('div');
		sideButtons.classList.add('horizontal-scroller-side-buttons');
		sideButtons.appendChild(buildPrevButton());
		sideButtons.appendChild(buildNextButton());
		wrapper.appendChild(sideButtons);
	}
}

function buildThresholdList() {
	const t = [];
	for (let i = 0; i <= 1; i += 0.05) {
		t.push(i);
	}
	return t;
}

function setupStatusObserver(scroller) {
	if (isBlockEditor() && editorDragActive) {
		if (scroller._statusObserver) {
			scroller._statusObserver.disconnect();
			scroller._statusObserver = null;
		}
		return;
	}

	if (scroller._statusObserver) {
		scroller._statusObserver.disconnect();
	}

	const win = getOwnerWindow(scroller);
	if (!win.IntersectionObserver) {
		return;
	}

	const observer = new win.IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				const item = entry.target;
				const prev = parseFloat(item.dataset.prevRatio || 0);
				const curr = entry.intersectionRatio;

				if (curr > 0.05) {
					item.classList.remove('out-of-view');
					if (curr >= 0.1) {
						item.classList.add('in-view');
						item.classList.remove('entering', 'exiting');
					} else {
						item.classList.remove('in-view');
						if (curr > prev) {
							item.classList.add('entering');
							item.classList.remove('exiting');
						} else if (curr < prev) {
							item.classList.add('exiting');
							item.classList.remove('entering');
						}
					}
				} else {
					item.classList.add('out-of-view');
					item.classList.remove('in-view', 'entering', 'exiting');
				}
				item.dataset.prevRatio = curr;
			});

			if (scroller._updateRangeDots) {
				scroller._updateRangeDots();
			}
		},
		{ root: scroller, threshold: buildThresholdList() }
	);

	Array.from(scroller.children).forEach((child) => observer.observe(child));
	scroller._statusObserver = observer;
}

function teardownScrollerRuntime(scroller) {
	clearAutoScrollRuntime(scroller);
	clearDotsRuntime(scroller);
	clearControlContainers(scroller);
	if (scroller._statusObserver) {
		scroller._statusObserver.disconnect();
		scroller._statusObserver = null;
	}
	teardownInfiniteLoop(scroller);
	removeWrapper(scroller);
}

function teardownAllEditorDragScrollers(root = document) {
	queryScrollerElements(root, '.is-style-horizontal-scroll').forEach(
		(scroller) => {
			teardownScrollerRuntime(scroller);
		}
	);
}

function queueEditorReinit(root = document) {
	if (!isBlockEditor()) {
		return;
	}
	const win = getRootWindow(root);
	if (editorReinitTimeout) {
		win.clearTimeout(editorReinitTimeout);
	}
	if (editorReinitRaf) {
		cancelFrame(root, editorReinitRaf);
	}
	editorReinitTimeout = win.setTimeout(() => {
		editorReinitTimeout = null;
		editorReinitRaf = requestFrame(root, () => {
			editorReinitRaf = null;
			if (!editorDragActive) {
				initScrollers(root);
			}
		});
	}, 120);
}

function updateEditorDragState() {
	if (!isBlockEditor()) {
		return false;
	}

	const isDragging = isEditorDraggingBlocks();
	if (isDragging === editorDragActive) {
		return isDragging;
	}

	editorDragActive = isDragging;
	if (editorDragActive) {
		teardownAllEditorDragScrollers();
	} else {
		queueEditorReinit();
	}
	return isDragging;
}

function initScroller(scroller) {
	if (isBlockEditor() && editorDragActive) {
		teardownScrollerRuntime(scroller);
		return;
	}

	if (scroller.classList.contains('is-style-horizontal-scroll')) {
		ensureWrapper(scroller);
	} else {
		removeWrapper(scroller);
		return;
	}

	setupScrollerButtons(scroller);
	setupStatusObserver(scroller);
}

function teardownInfiniteLoop(scroller) {
	if (scroller.dataset.loopInitialised !== 'true') {
		return;
	}
	Array.from(scroller.children)
		.filter((el) => el.classList.contains('cloned-slide'))
		.forEach((c) => {
			try {
				c.remove();
			} catch {
				// Ignore removal errors.
			}
		});
	if (scroller._loopScrollHandler) {
		scroller.removeEventListener('scroll', scroller._loopScrollHandler);
		scroller._loopScrollHandler = null;
	}
	scroller.scrollLeft = 0;
	delete scroller._loopStartTarget;
	delete scroller.dataset.loopInitialised;
	if (scroller._updateRangeDots) {
		scroller._updateRangeDots();
	}
}

function watchLoopToggle(scroller) {
	if (scroller._loopObserver) {
		return;
	}
	const Observer =
		getOwnerWindow(scroller).MutationObserver || window.MutationObserver;
	if (!Observer) {
		return;
	}
	const observer = new Observer(() => {
		if (isBlockEditor() && editorDragActive) {
			teardownInfiniteLoop(scroller);
			return;
		}
		if (!scroller.classList.contains('horizontal-scroller-loop')) {
			teardownInfiniteLoop(scroller);
		} else {
			setupInfiniteLoop(scroller);
		}
		if (scroller._updateRangeDots) {
			scroller._updateRangeDots();
		}
	});
	observer.observe(scroller, {
		attributes: true,
		attributeFilter: ['class'],
	});
	scroller._loopObserver = observer;
	scroller.dataset.loopObserverAttached = 'true';
}

function watchChildrenForLoop(scroller) {
	if (scroller._childObserverAttached) {
		return;
	}
	const Observer =
		getOwnerWindow(scroller).MutationObserver || window.MutationObserver;
	if (!Observer) {
		return;
	}
	const mo = new Observer((mutations) => {
		if (isBlockEditor() && editorDragActive) {
			teardownScrollerRuntime(scroller);
			return;
		}

		const realChange = mutations.some((m) => {
			return (
				Array.from(m.addedNodes).some(
					(n) =>
						n.nodeType === 1 &&
						!n.classList.contains('cloned-slide')
				) ||
				Array.from(m.removedNodes).some(
					(n) =>
						n.nodeType === 1 &&
						!n.classList.contains('cloned-slide')
				)
			);
		});

		if (!realChange) {
			return;
		}

		if (scroller.classList.contains('horizontal-scroller-loop')) {
			teardownInfiniteLoop(scroller);
			setupInfiniteLoop(scroller);
		}

		setupScrollerButtons(scroller);
		setupStatusObserver(scroller);
	});

	mo.observe(scroller, { childList: true });
	scroller._childObserverAttached = true;
	scroller._childObserver = mo;
}

function initInfiniteLoops(root = document) {
	if (isBlockEditor() && editorDragActive) {
		queryScrollerElements(root, '[data-loop-initialised="true"]').forEach(
			teardownInfiniteLoop
		);
		return;
	}

	if (isBlockEditor()) {
		queryScrollerElements(root, '[data-loop-initialised="true"]').forEach(
			(s) => {
				if (!s.classList.contains('horizontal-scroller-loop')) {
					teardownInfiniteLoop(s);
				}
			}
		);
	}

	queryScrollerElements(
		root,
		'.is-style-horizontal-scroll.horizontal-scroller-loop'
	).forEach(setupInfiniteLoop);
}

function initOneScroller(scroller) {
	if (isBlockEditor() && editorDragActive) {
		teardownScrollerRuntime(scroller);
		return;
	}

	maybeRandomizeSlidesOnLoad(scroller);
	initScroller(scroller);
	if (scroller.classList.contains('horizontal-scroller-loop')) {
		setupInfiniteLoop(scroller);
	}
}

function scheduleScrollerInit(scroller) {
	// A copied loop marker has no corresponding event handler on a DOM clone.
	if (
		scroller.dataset.loopInitialised === 'true' &&
		!scroller._loopScrollHandler
	) {
		teardownInfiniteLoop(scroller);
	}
	if (isBlockEditor() && editorDragActive) {
		return;
	}

	watchLoopToggle(scroller);
	watchChildrenForLoop(scroller);

	if (
		isBlockEditor() &&
		scroller.classList.contains('wp-block-post-template')
	) {
		if (scroller.querySelectorAll('.wp-block-post').length) {
			initOneScroller(scroller);
			return;
		}

		const win = getOwnerWindow(scroller);
		let didInit = false;
		if (typeof wp !== 'undefined' && wp.data && wp.data.subscribe) {
			const unsubscribe = wp.data.subscribe(() => {
				if (didInit) {
					unsubscribe();
					return;
				}

				if (scroller.querySelectorAll('.wp-block-post').length) {
					didInit = true;
					unsubscribe();
					initOneScroller(scroller);
				}
			});
		} else {
			const Observer = win.MutationObserver || window.MutationObserver;
			if (Observer) {
				const obs = new Observer(() => {
					if (
						!didInit &&
						scroller.querySelectorAll('.wp-block-post').length
					) {
						didInit = true;
						obs.disconnect();
						initOneScroller(scroller);
					}
				});
				obs.observe(scroller, { childList: true, subtree: true });
			}
		}

		win.setTimeout(() => {
			if (!didInit) {
				didInit = true;
				initOneScroller(scroller);
			}
		}, 3000);
	} else {
		initOneScroller(scroller);
	}
}

function initScrollers(root = document) {
	if (isBlockEditor() && editorDragActive) {
		teardownAllEditorDragScrollers(root);
		return;
	}

	if (isScrollerElement(root)) {
		scheduleScrollerInit(root);
		initInfiniteLoops(root);
		return;
	}

	queryScrollerElements(root, '.is-style-horizontal-scroll').forEach(
		scheduleScrollerInit
	);
	initInfiniteLoops(root);
}

const flexlineOnEarlyReady = (callback) => {
	if (window.Flexline && typeof window.Flexline.onEarlyReady === 'function') {
		window.Flexline.onEarlyReady(callback);
		return;
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', callback, { once: true });
	} else {
		callback();
	}
};

function disconnectScrollerObservers(scroller) {
	scroller._loopObserver?.disconnect();
	scroller._childObserver?.disconnect();
	scroller._loopObserver = null;
	scroller._childObserver = null;
	scroller._childObserverAttached = false;
	delete scroller.dataset.loopObserverAttached;
}

function teardownScrollers(root = document) {
	queryScrollerElements(root, '.is-style-horizontal-scroll').forEach(
		disconnectScrollerObservers
	);
	if (isScrollerElement(root)) {
		disconnectScrollerObservers(root);
	}
	if (isScrollerElement(root)) {
		teardownScrollerRuntime(root);
		return;
	}

	queryScrollerElements(root, '.is-style-horizontal-scroll').forEach(
		teardownScrollerRuntime
	);
}

window.FlexlineHorizontalScroll = {
	init: initScrollers,
	teardown: teardownScrollers,
};

// Preserve automatic front-end behavior while giving editor controls an
// idempotent API to re-run against editor-canvas after class/attribute changes.
flexlineOnEarlyReady(() => initScrollers(document));
window.addEventListener('load', () => initScrollers(document));
document.addEventListener('flexline-horizontal-scroller-updated', (event) => {
	initScrollers(event.detail?.root || document);
});

if (isBlockEditor()) {
	const Observer = window.MutationObserver;
	if (Observer) {
		const bodyObserver = new Observer((records) => {
			if (updateEditorDragState()) {
				return;
			}
			for (const rec of records) {
				for (const node of rec.addedNodes) {
					if (
						node.nodeType === 1 &&
						node.classList.contains('is-style-horizontal-scroll') &&
						!node.dataset._scrollerInitQueued
					) {
						node.dataset._scrollerInitQueued = 'true';
						scheduleScrollerInit(node);
					}
					if (node.nodeType === 1 && node.querySelectorAll) {
						node.querySelectorAll(
							'.is-style-horizontal-scroll'
						).forEach((scroller) => {
							if (!scroller.dataset._scrollerInitQueued) {
								scroller.dataset._scrollerInitQueued = 'true';
								scheduleScrollerInit(scroller);
							}
						});
					}
				}
			}
		});

		const observeEditorBody = () => {
			if (!document.body || typeof document.body.nodeType !== 'number') {
				return false;
			}
			try {
				bodyObserver.observe(document.body, {
					childList: true,
					subtree: true,
				});
				return true;
			} catch {
				return false;
			}
		};

		if (!observeEditorBody()) {
			document.addEventListener('DOMContentLoaded', observeEditorBody, {
				once: true,
			});
			requestFrame(document, observeEditorBody);
		}
	}
	wp.domReady(() => {
		let t;
		editorDragActive = isEditorDraggingBlocks();
		if (editorDragActive) {
			teardownAllEditorDragScrollers();
		}
		wp.data.subscribe(() => {
			const wasDragging = editorDragActive;
			const isDragging = updateEditorDragState();
			if (isDragging) {
				return;
			}
			if (wasDragging !== isDragging) {
				return;
			}
			window.clearTimeout(t);
			t = window.setTimeout(() => {
				if (!updateEditorDragState()) {
					initScrollers();
				}
			}, 200);
		});
	});
}
