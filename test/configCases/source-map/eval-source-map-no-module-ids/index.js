// A single module: with no ids assigned, any other one would fail to render.
it("should render a module that has no id", function () {
	expect(typeof __webpack_modules__).toBe("object");
});
