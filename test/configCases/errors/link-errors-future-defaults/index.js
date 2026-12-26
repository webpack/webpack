import { x as ambiguous } from "./amb-export.js";
import * as unusedConflict from "./amb.js";
import { x as forwarded } from "./amb-forward.js";
import * as outer from "./amb-outer.js";
import { x as circular } from "./circ-1.js";

it("should report both link errors as build errors under futureDefaults", () => {
	expect(ambiguous).toBe(undefined);
	expect(circular).toBe(undefined);
});

it("should omit an ambiguous name nobody imports without an error", () => {
	expect(Object.keys(unusedConflict)).toEqual([]);
});

it("should name the conflicting sources of a nested ambiguous name", () => {
	expect(outer.nested.x).toBe(undefined);
});

it("should follow a lone star source to the module with the conflict", () => {
	expect(forwarded).toBe(undefined);
});
