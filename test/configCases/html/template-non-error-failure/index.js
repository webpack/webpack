it("should fail the module when the template fails with a value other than an error", () => {
	expect(() => require("./page.html")).toThrow();
});
