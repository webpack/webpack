it("should fail requests for resources larger than maxSize", () => {
	expect(() => {
		require("http://localhost:9990/repeat.js?max-size");
	}).toThrow();
	// under the limit on the wire, over it once decompressed
	expect(() => {
		require("http://localhost:9990/repeat.js?gzip");
	}).toThrow();
	expect(require("http://localhost:9990/resolve.js?gzip")).toBeDefined();
	expect(require("http://localhost:9990/index.css?max-size")).toBeDefined();
});
