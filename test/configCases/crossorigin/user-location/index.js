// The runtime this entry is inlined into must still read the page's location
const location = { origin: "https://example.com", href: "https://example.com/" };

it("loads a same-origin chunk without crossorigin when the entry declares location", () => {
	expect(location.origin).toBe("https://example.com");
	const promise = import(/* webpackChunkName: "chunk" */ "./chunk");

	const script = document.head._children.find(
		(child) => child._type === "script"
	);
	const link = document.head._children.find((child) => child._type === "link");
	expect(script.src).toBe("https://test.cases/path/chunk.web.js");
	expect(script.crossOrigin).toBe(undefined);
	expect(link.rel).toBe("preload");
	expect(link.href).toBe("https://test.cases/path/child.web.js");
	expect(link.crossOrigin).toBe(undefined);
	__non_webpack_require__("./chunk.web.js");

	return promise;
});
