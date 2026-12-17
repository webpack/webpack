it("should fail the module when the template fails with no error", () => {
	expect(() => require("./page.html")).toThrow();
});
