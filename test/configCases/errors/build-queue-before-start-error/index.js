it("should fail the import of a module whose build never started", () => {
	expect(() => require("./rejected.js")).toThrow(/Cannot find module/);
});
