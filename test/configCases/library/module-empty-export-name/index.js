import * as library from "./library.mjs";
import * as ns from "./reexport.js";
import * as local from "./local.js";
import * as named from "./reexport-named.js";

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

it("should keep a local binding exported under the empty string name", () => {
	const key = String("");
	expect(local[key]).toBe(1);
	expect(Object.keys(local).sort()).toEqual(["", "y"]);
});

it("should re-export the empty string name of another module", () => {
	const key = String("");
	expect(named[key]).toBe(1);
	expect(Object.keys(named).sort()).toEqual(["", "z"]);
});
