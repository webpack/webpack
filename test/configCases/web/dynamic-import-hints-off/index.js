// Never called: the entry only has to reference these chunks to prefetch them.
export const unused = () => [
	import(/* webpackChunkName: "entry-on" */ "./entry-on"),
	import(
		/* webpackChunkName: "entry-off", webpackPrefetch: false */ "./entry-off"
	)
];

const hrefs = (rel) =>
	document.head._children
		.filter((node) => node._type === "link" && node.rel === rel)
		.map((link) => link.href);

it("should let `webpackPrefetch: false` turn off dynamicImportPrefetch", () => {
	const prefetched = hrefs("prefetch").join();
	expect(prefetched).toContain("entry-on.js");
	expect(prefetched).not.toContain("entry-off");
});

it("should let `false` turn off the preload and fetchPriority defaults", async () => {
	const promise = import(
		/* webpackChunkName: "parent", webpackPrefetch: false, webpackFetchPriority: false */ "./parent"
	);
	const script = document.head._children.find(
		(node) => node._type === "script" && node.src.endsWith("parent.js")
	);
	expect(script._attributes.fetchpriority).toBeUndefined();
	__non_webpack_require__("./parent.js");
	script.onload();
	await promise;

	const preloaded = hrefs("preload").join();
	expect(preloaded).toContain("child-on.js");
	expect(preloaded).toContain("child-on.css");
	// Neither its JavaScript nor its CSS, which `dynamicImportCssPreload` adds.
	expect(preloaded).not.toContain("child-off");
});
