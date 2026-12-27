it("should keep equally named bindings of concatenated modules apart", async () => {
	const library = await import(/* webpackIgnore: true */ LIBRARY);
	expect(library.first).toBe(1);
	expect(library.second).toBe(10);

	// the same instance, which the library ran
	const barrel = await import("./barrel.js");
	barrel.bumpFirst();
	expect(library.first).toBe(2);
	expect(library.second).toBe(10);
	library.bumpSecond();
	expect(library.first).toBe(2);
	expect(library.second).toBe(11);
});
