import * as library from "./library.mjs";

it("should keep the own exports of a module that star-reexports an external", () => {
	expect(library.externalValue).toBe(42);
	expect(library.own).toBe(1);
	expect(library.deep).toBe(2);
	expect(Object.keys(library)).toEqual(["deep", "externalValue", "own"]);
});
