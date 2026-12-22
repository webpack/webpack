it("should add the plugin's platform to the target's", () => {
	expect(PLATFORM.node).toBe(true);
	expect(PLATFORM.web).toBe(true);
});
