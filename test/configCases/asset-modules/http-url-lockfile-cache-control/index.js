it("should reject replacing locked content with uncached content", () => {
	expect(() => {
		require("http://localhost:9990/folder/sub-dependency.js?no-cache");
	}).toThrow();
	expect(() => {
		require("http://localhost:9990/folder/sub-dependency.js?no-store");
	}).toThrow();
});
