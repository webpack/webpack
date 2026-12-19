import { aliased, inner } from "./outer";
import * as outer from "./outer";
import { plain, sub } from "./barrel";
import * as counter from "./counter";
import { readCount } from "./counter";

it("should reject a write through a re-exported namespace", () => {
	expect(() => {
		sub.count = 99;
	}).toThrow(TypeError);
	expect(() => {
		sub.count++;
	}).toThrow(TypeError);
	expect(() => {
		sub.count += 1;
	}).toThrow(TypeError);
	expect(readCount()).toBe(0);
});

it("should reject a write through nested and aliased namespaces", () => {
	expect(() => {
		inner.sub.count = 1;
	}).toThrow(TypeError);
	expect(() => {
		outer.inner.sub.count = 2;
	}).toThrow(TypeError);
	expect(() => {
		aliased.count = 3;
	}).toThrow(TypeError);
	expect(readCount()).toBe(0);
});

it("should still write a property of an imported object", () => {
	plain.count = 5;
	plain.count++;
	expect(plain.count).toBe(6);
});

it("should reject the outer write when a nested write comes first", () => {
	expect(() => {
		counter.count = plain.nested = 1;
	}).toThrow(TypeError);
	expect(() => {
		sub.count = plain.nested++;
	}).toThrow(TypeError);
	expect(plain.nested).toBe(2);
	expect(readCount()).toBe(0);
});

it("should still concatenate every module", () => {
	const concatenated = __STATS__.modules.filter((m) => m.modules);
	expect(concatenated).toHaveLength(1);
	expect(concatenated[0].modules.map((m) => m.name).sort()).toEqual([
		"./barrel.js",
		"./counter.js",
		"./index.js"
	]);
});
