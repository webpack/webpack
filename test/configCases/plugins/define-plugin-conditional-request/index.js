const name = "kept";
/* padding padding padding padding padding padding */

it("should keep the module whole when a defined conditional is required", () => {
	expect(() => require(CONDITIONAL_REQUEST)).toThrow(/Cannot find module/);
	expect(name).toBe("kept");
});
