export const legacyUrl = new URL(
	/* webpackPrefetch: true */ "./legacy.js",
	import.meta.url
).href;

export const cdnUrl = new URL("./cdn.txt", import.meta.url).href;
