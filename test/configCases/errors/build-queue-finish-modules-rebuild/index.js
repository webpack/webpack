it("should fail the import of a module whose build never started", () => {
	expect(() => require("./late.js")).toThrow(/Cannot find module/);
});
