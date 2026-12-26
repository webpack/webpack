import value from "./value";

it("should run on the runtime of the stylesheet entry point it depends on", () => {
	expect(value).toBe("value");
	expect(typeof __webpack_require__).toBe("function");
});
