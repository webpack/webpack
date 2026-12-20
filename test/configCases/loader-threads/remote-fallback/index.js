it("builds a module on the main thread when its loader taps a hook", () => {
	expect(require("./a.txt")).toBe("a:main");
	expect(require("./b.txt")).toBe("b:main");
});
