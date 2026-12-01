const addTag = (type, src) => {
	const tag = document.createElement("script");
	tag.setAttribute("type", type);
	tag.setAttribute("src", src);
	document.head.appendChild(tag);
	return tag;
};

it("should not reuse a script tag that does not run as JavaScript", () => {
	const url = __webpack_public_path__ + "a.js";
	addTag("text/template", url);
	addTag("application/json", url);

	const promise = import(/* webpackChunkName: "a" */ "./a");

	const children = document.head._children;
	expect(children).toHaveLength(3);
	const script = children[2];
	expect(script.src).toBe("https://test.cases/path/a.js");

	__non_webpack_require__("./a.js");
	script.onload({ type: "load", target: script });

	return promise.then(module => {
		expect(module.default).toBe("a");
	});
});

it("should reuse a script tag with a JavaScript type", () => {
	const tag = addTag("text/javascript", __webpack_public_path__ + "b.js");
	const count = document.head._children.length;

	const promise = import(/* webpackChunkName: "b" */ "./b");

	expect(document.head._children).toHaveLength(count);

	__non_webpack_require__("./b.js");
	tag.onload({ type: "load", target: tag });

	return promise.then(module => {
		expect(module.default).toBe("b");
	});
});
