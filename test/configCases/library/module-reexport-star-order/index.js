import * as library from "./library.mjs";

it("should keep every star reexport of a module that reexports an external", () => {
	expect(Object.keys(library)).toEqual(["externalValue", "first", "second"]);
});
