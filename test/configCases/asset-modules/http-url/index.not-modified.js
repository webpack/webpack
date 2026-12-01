it("should report a not modified response without a cached response as a module error", () => {
	expect(() => {
		require("http://localhost:9990/resolve.js?not-modified");
	}).toThrow();
});

it("should report a not modified response with a Location header and without a cached response as a module error", () => {
	expect(() => {
		require("http://localhost:9990/resolve.js?not-modified-location");
	}).toThrow();
});
