import * as library from "./library.mjs";
import * as ns from "./reexport.js";

it("should re-export a binding under the empty string name", () => {
	expect(ns[""]).toBe(1);
	expect(ns.y).toBe(2);
	expect(Object.keys(ns).sort()).toEqual(["", "y"]);
});

it("should export a binding under the empty string name from a library", () => {
	expect(library[""]).toBe(1);
	expect(library.y).toBe(2);
	expect(Object.keys(library).filter((key) => key !== "__esModule").sort()).toEqual(["", "y"]);
});
