// the lists differ only in where they split, so each glob needs its own module
const commaSpaceInOnePattern = import.meta.glob(["./d/**/*.js, ./d/b.js"], {
	eager: true
});
const commaInOnePattern = import.meta.glob(["./d/**/*.js,./d/b.js"], {
	eager: true
});
const twoPatterns = import.meta.glob(["./d/**/*.js", "./d/b.js"], {
	eager: true
});

it("should keep a pattern holding a comma apart from a list of patterns", () => {
	expect(Object.keys(commaSpaceInOnePattern)).toEqual([]);
	expect(Object.keys(commaInOnePattern)).toEqual([]);
	expect(Object.keys(twoPatterns).sort()).toEqual(["./d/a.js", "./d/b.js"]);
	expect(twoPatterns["./d/a.js"].default).toBe("a");
});
