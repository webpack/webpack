it("should evaluate `module.hot` as truthy when the plugin is applied late", () => {
	expect(module.hot).toBeTruthy();
	expect(require("./styles")).toBe("enabled");
});
