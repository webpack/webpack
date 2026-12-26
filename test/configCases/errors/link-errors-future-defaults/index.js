import { x as ambiguous } from "./amb-export.js";
import * as unusedConflict from "./amb.js";
import { x as cyclic } from "./amb-cycle.js";
import { x as cyclicBack } from "./amb-cycle-back.js";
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

it("should not name a star source that only leads back into the cycle", () => {
	expect(cyclic).toBe(undefined);
	expect(cyclicBack).toBe(undefined);
});
