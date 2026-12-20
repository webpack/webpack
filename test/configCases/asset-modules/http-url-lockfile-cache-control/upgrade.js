it("should accept uncached content when upgrading an unfrozen lockfile", () => {
	expect(require("http://localhost:9990/folder/sub-dependency.js?no-cache").value).toBe(42);
	expect(require("http://localhost:9990/folder/sub-dependency.js?no-store").value).toBe(42);
});
