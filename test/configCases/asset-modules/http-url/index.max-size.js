it("should fail requests for resources larger than maxSize", () => {
	expect(() => {
		require("http://localhost:9990/resolve.js?max-size");
	}).toThrow();
	expect(() => {
		require("http://localhost:9990/resolve.js?gzip");
	}).toThrow();
	expect(require("http://localhost:9990/index.css?max-size")).toBeDefined();
});
