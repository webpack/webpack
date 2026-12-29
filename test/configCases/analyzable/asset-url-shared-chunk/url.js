export const url = new URL(
	/* webpackPreload: true, webpackPreloadAs: "fetch" */ "./asset.txt",
	import.meta.url
);
export const resolved = import.meta.resolve("./asset.txt");
