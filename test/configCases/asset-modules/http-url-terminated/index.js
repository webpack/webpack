it("should fail requests whose response ends before the full body arrives", () => {
	expect(() => {
		require("http://localhost:9990/resolve.js?truncated");
	}).toThrow();
	expect(() => {
		require("http://localhost:9990/resolve.js?truncated-gzip");
	}).toThrow();
	expect(() => {
		require("http://localhost:9990/resolve.js?truncated-br");
	}).toThrow();
	expect(() => {
		require("http://localhost:9990/resolve.js?truncated-deflate");
	}).toThrow();
	expect(require("http://localhost:9990/resolve.js").value).toBe(42);
});
