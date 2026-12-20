__webpack_public_path__ = "https://test.cases/path/";

it("should keep the charset attribute on a classic chunk script", async () => {
	const promise = import(/* webpackChunkName: "chunk" */ "./chunk.js");
	const script = document.head._children[document.head._children.length - 1];
	expect(script._type).toBe("script");
	expect(script.src).toBe("https://test.cases/path/chunk.js");
	expect(script.charset).toBe("utf-8");

	__non_webpack_require__("./chunk.js");
	script.onload();
	expect((await promise).default).toBe("chunk");
});
