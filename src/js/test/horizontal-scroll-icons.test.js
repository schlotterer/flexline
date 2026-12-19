import { expect, test } from 'vitest';
import '../horizontal-scroll';

test('scroller controls resolve media URLs and retain fallback icons', () => {
	document.body.innerHTML =
		'<section class="is-style-horizontal-scroll horizontal-scroller-navigation horizontal-scroller-auto"><div></div><div></div></section>';
	const scroller = document.querySelector('section');
	scroller.dataset.iconPrevUrl = '../uploads/previous.svg';
	scroller.dataset.iconNextUrl = 'file:///icon.svg';
	scroller.dataset.iconPauseUrl = 'data:text/plain,placeholder';
	const runtime = window.FlexlineHorizontalScroll;

	try {
		runtime.init(scroller);
		const button = (name) =>
			document.querySelector(`.is-horizontal-scroll-${name}`);

		expect(button('prev').querySelector('img').src).toBe(
			new URL('../uploads/previous.svg', scroller.ownerDocument.baseURI)
				.href
		);
		expect(button('next').querySelector('svg')).not.toBeNull();
		expect(button('pause').querySelector('svg')).not.toBeNull();
		button('pause').click();
		expect(button('pause').getAttribute('aria-label')).toBe(
			'Resume auto-scroll'
		);
	} finally {
		runtime.teardown(scroller);
		document.body.replaceChildren();
	}
});
