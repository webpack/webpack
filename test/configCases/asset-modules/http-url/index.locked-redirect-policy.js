it("should check a locked redirect target against allowedUris", () => {
	expect(() => {
		require("http://localhost:9990/resolve.js?redirect");
	}).toThrow();
});
