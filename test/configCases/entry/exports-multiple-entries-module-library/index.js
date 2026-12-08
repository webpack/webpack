it("should export the last inlined entry's bindings when an earlier entry is wrapped", async () => {
	const library = await import(/* webpackIgnore: true */ "./library.mjs");
	expect(library.b).toBe("b");
});
