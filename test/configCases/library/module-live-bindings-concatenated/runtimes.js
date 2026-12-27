it("should keep concatenated modules live in each runtime sharing their chunk", async () => {
	const library = await import(/* webpackIgnore: true */ LIBRARY);
	const other = await import(/* webpackIgnore: true */ OTHER);
	expect([library.first, library.second]).toEqual([1, 10]);
	expect([other.first, other.second]).toEqual([1, 10]);

	library.bumpFirst();
	other.bumpSecond();
	expect([library.first, library.second]).toEqual([2, 10]);
	expect([other.first, other.second]).toEqual([1, 11]);
});
