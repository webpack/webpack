it("should report a proxy that cannot be reached", () => {
	expect(() => {
		require("http://localhost:9990/resolve.js");
	}).toThrow();
});
