it("should load a copy another entry has too", () => {
	expect(require("./mod.js?22")).toBe(1);
});
