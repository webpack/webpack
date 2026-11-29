export const legacyUrl = new URL(
	/* webpackPrefetch: true */ "./legacy.js",
	import.meta.url
).href;
