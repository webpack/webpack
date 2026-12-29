export const url = new URL(
	/* webpackPreload: true, webpackPreloadAs: "image" */ "./image.png",
	import.meta.url
).href;
export const resolved = import.meta.resolve("./image.png");
