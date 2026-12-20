it("should resolve an asset without a JavaScript wrapper", () => {
	const resolved = import.meta.resolve("./file.txt");
	expect(resolved).toBe(new URL("./file.txt", import.meta.url).href);
	expect(resolved).toMatch(/\/file\.txt$/);
});
