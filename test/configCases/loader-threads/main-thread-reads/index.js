it("reads a resource through a custom readResource tap", () => {
	expect(require("./hooked")).toBe("hooked");
});
