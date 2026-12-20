it("reads a resource through a readResource interceptor", () => {
	expect(require("./hooked")).toBe("hooked");
});
