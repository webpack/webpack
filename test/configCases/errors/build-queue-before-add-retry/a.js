it("should import the module a later attempt built", () => {
	expect(require("./shared")).toBe("shared");
});
