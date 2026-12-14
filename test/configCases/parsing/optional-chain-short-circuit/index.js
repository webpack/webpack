import { deleted, deletedChain } from "./strict";

it("should fold a comparison of a short-circuited chain as undefined", () => {
	expect(null?.a === undefined ? "undefined" : "other").toBe("undefined");
	expect(null?.a.b() === undefined ? "undefined" : "other").toBe("undefined");
	expect(NULL_VALUE?.a === null ? "null" : "other").toBe("other");
	expect(null?.a < 1 ? "less" : "other").toBe("other");
	expect(typeof null?.a === "undefined" ? "undefined" : "other").toBe(
		"undefined"
	);
});

it("should not evaluate the arguments of a short-circuited call", () => {
	let calls = 0;
	const result = null?.(calls++) === undefined ? "undefined" : "other";
	expect(result).toBe("undefined");
	expect(calls).toBe(0);
});

it("should keep the side effects of a nullish receiver", () => {
	let calls = 0;
	expect(([calls++] && null)?.a).toBeUndefined();
	expect(((calls++, 1) ? null : 0)?.a).toBeUndefined();
	expect(calls).toBe(2);
});

it("should not add dependencies from a short-circuited chain", () => {
	let calls = 0;
	expect(([calls++] && null)?.(require("./missing"))).toBeUndefined();
	expect(NULL_VALUE?.(require("./missing")) ** 0).toBe(1);
	expect(() => {
		class Derived extends NULL_VALUE?.(require("./missing")) {}
		return Derived;
	}).toThrow(TypeError);
	expect(calls).toBe(1);
});

it("should delete a short-circuited chain in strict mode", () => {
	expect(deleted).toBe(true);
	expect(deletedChain).toBe(true);
});

it("should not read a local named undefined", () => {
	// eslint-disable-next-line no-shadow-restricted-names
	const read = (undefined) => [null?.a, NULL_VALUE?.a.b];
	expect(read(5)).toEqual([undefined, undefined]);
});

it("should keep a short-circuited chain valid as an operand", () => {
	expect(null?.a ** 0).toBe(1);
	expect(NULL_VALUE?.a /* exponent */ ** 2).toBeNaN();
	expect(require("./script")).toEqual([1, 1]);
	expect(() => {
		class Derived extends NULL_VALUE?.a {}
		return Derived;
	}).toThrow(TypeError);
});

it("should keep a short-circuited chain apart from the line before it", () => {
	let value = 1
	NULL_VALUE?.a.b()
	let other = 1 // extends
	NULL_VALUE?.a
	expect(value + other).toBe(2);
});
