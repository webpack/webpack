// The runtime this entry is inlined into must still read the page's location
const location = { origin: "https://example.com", href: "https://example.com/" };
__webpack_public_path__ = "https://test.cases/path/";

it("preloads a same-origin module without crossorigin when the entry declares location", () => {
	expect(location.origin).toBe("https://example.com");
	const promise = import(/* webpackChunkName: "chunk" */ "./chunk");

	const link = document.head._children.find(
		(child) => child._type === "link" && child.rel === "modulepreload"
	);
	expect(link.href).toBe("https://test.cases/path/child.mjs");
	expect(link.crossOrigin).toBe(undefined);

	return promise;
});
