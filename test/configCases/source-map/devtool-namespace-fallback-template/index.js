it("should load both copies of the module", () => {
	expect(require("./mod.js?1")).toBe(1);
	expect(require("./mod.js?22")).toBe(1);
});
