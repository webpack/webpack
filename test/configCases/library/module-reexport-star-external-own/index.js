import * as conflict from "./conflict.mjs";
import * as explicit from "./explicit.mjs";
import * as library from "./library.mjs";

it("should keep the own exports of a module that star-reexports an external", () => {
	expect(library.externalValue).toBe(42);
	expect(library.deep).toBe(2);
	expect(Object.keys(library)).toEqual([
		"deep",
		"externalValue",
		"increment",
		"own"
	]);
	expect(library.own).toBe(1);
	library.increment();
	expect(library.own).toBe(2);
});

it("should omit an ambiguous star export without dropping unambiguous exports", () => {
	expect(Object.keys(conflict)).toEqual([
		"deep",
		"externalValue",
		"increment",
		"sibling"
	]);
	expect(conflict.deep).toBe(2);
	expect(conflict.externalValue).toBe(42);
	expect(conflict.sibling).toBe(4);
	expect(explicit.own).toBe(3);
});
