import { bumpFirst, bumpSecond } from "./barrel.js";

// The modules run and write before the library registers its setters
bumpFirst();
bumpSecond();

it("should start from what concatenated modules that already ran hold", async () => {
	const library = await import(/* webpackIgnore: true */ LIBRARY);
	expect(library.first).toBe(2);
	expect(library.second).toBe(11);
	library.bumpFirst();
	expect(library.first).toBe(3);
	expect(library.second).toBe(11);
});
