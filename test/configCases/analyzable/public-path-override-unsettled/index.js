import fs from "fs";
import path from "path";

const read = (name) =>
	fs.readFileSync(path.join(__STATS__.outputPath, name), "utf8");
const importMap = /\bchunkImports = \{/;

it("should keep the runtime form when two modules assign different values", () => {
	expect(read("disagreeing.mjs")).not.toMatch(importMap);
});

it("should keep the runtime form when one module assigns twice", () => {
	expect(read("twice.mjs")).not.toMatch(importMap);
});

it("should keep the runtime form when a branch may never assign", () => {
	expect(read("branching.mjs")).not.toMatch(importMap);
});

it("should keep the runtime form when the assignment appends to the slot", () => {
	expect(read("compound.mjs")).not.toMatch(importMap);
});

it("should keep the runtime form when a logical operator may skip the assignment", () => {
	expect(read("logical.mjs")).not.toMatch(importMap);
});

it("should keep the runtime form when a conditional may skip the assignment", () => {
	expect(read("conditional.mjs")).not.toMatch(importMap);
});

it("should keep the runtime form when a return may come before the assignment", () => {
	expect(read("returning.mjs")).not.toMatch(importMap);
});

it("should keep the runtime form when a short-circuit may skip the assignment", () => {
	expect(read("optional.mjs")).not.toMatch(importMap);
});

it("should keep the runtime form when an update writes the slot after it", () => {
	expect(read("updating.mjs")).not.toMatch(importMap);
});

it("should keep the runtime form when a name the const reads is rebound later", () => {
	// The initializer is evaluated where the assignment sits, so a name bound
	// since the declaration ran would make the value the module settled on a
	// different one from the value the const holds.
	expect(read("rebound.mjs")).not.toMatch(importMap);
});

it("should keep the runtime form when a pattern unpacks the value into the slot", () => {
	// Destructuring a string gives the target one character of it, never the
	// whole value the right side names.
	expect(read("destructured.mjs")).not.toMatch(importMap);
	expect(read("unpacked.mjs")).not.toMatch(importMap);
});

it("should keep the runtime form when the const converts an object to a string", () => {
	// Only the program knows what converting a regular expression gives, since
	// it can replace the conversion before the declaration runs.
	expect(read("converted.mjs")).not.toMatch(importMap);
});
