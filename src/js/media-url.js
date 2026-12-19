/**
 * Validate at the point of use, including URLs from legacy saved data attributes.
 *
 * @param {string} value   Media URL.
 * @param {string} baseURI Base URI of the document that owns the media element.
 * @return {URL|null} Parsed HTTP(S) URL, or null for an unsafe/empty value.
 */
export function getHttpMediaUrl(value, baseURI = document.baseURI) {
	if (typeof value !== 'string' || !value.trim()) {
		return null;
	}

	try {
		const url = new URL(value, baseURI);
		return ['http:', 'https:'].includes(url.protocol) ? url : null;
	} catch (error) {
		return null;
	}
}
