import {
	calls,
	commonJsCalls,
	commonJsReceiverCalls,
	commonJsReplacedCalls,
	commonJsWrittenOutsideCalls,
	declarationCalls,
	namespaceCall,
	writtenCalls
} from "./helper";

const source = () => require("fs").readFileSync(__filename, "utf8");

/**
 * @param {string} name an export's name
 * @returns {RegExp} a call of it through `(0, …)`
 */
const wrapped = (name) =>
	new RegExp(`\\(0,[^;\\n]{0,80}?\\b${name}\\b[^;\\n(]{0,20}\\)\\(`);

it("should call a const arrow export without the receiver wrapper", () => {
	expect(calls()).toEqual([2, 4, 4, undefined, undefined]);
	for (const name of ["arrow", "renamed", "default"]) {
		expect(source()).not.toMatch(wrapped(name));
	}
});

it("should keep the wrapper where the export may read its receiver", () => {
	for (const name of ["plain", "notArrow"]) {
		expect(source()).toMatch(wrapped(name));
	}
});

it("should call a function declaration nothing writes without the wrapper", () => {
	expect(declarationCalls()).toEqual([6, 1, 5, 7, 9, "bare"]);
	for (const name of ["declared", "reexported"]) {
		expect(source()).not.toMatch(wrapped(name));
	}
	// one written later, or in a module calling eval(), keeps it
	for (const name of ["rewritten", "evaluated", "escapedEvaluated"]) {
		expect(source()).toMatch(wrapped(name));
	}
});

it("should keep the wrapper for a function declaration something writes", () => {
	expect(writtenCalls()).toEqual([
		"swapped",
		"looped",
		"bumped",
		"reassigned",
		"required"
	]);
	for (const name of [
		"required",
		"reassigned",
		"swapped",
		"looped",
		"bumped",
		"cjsBlock",
		"cjsRedeclared"
	]) {
		expect(source()).toMatch(wrapped(name));
	}
});

it("should call a CommonJS export ignoring its receiver without the wrapper", () => {
	expect(commonJsCalls()).toEqual([10, 2, 4, 6, 7, 5]);
	for (const name of [
		"forwarded",
		"cjsDeclared",
		"cjsArrow",
		"cjsMethod",
		"cjsProperty",
		"cjsShorthand"
	]) {
		expect(source()).not.toMatch(wrapped(name));
	}
});

it("should keep the wrapper on a CommonJS export that may read its receiver", () => {
	expect(commonJsReceiverCalls()).toEqual([
		"bare",
		"bare",
		"bare",
		"bare",
		"bare",
		"bare",
		"bare",
		"bare",
		"bare",
		"bare",
		"bare",
		"bare",
		"bare",
		"bare",
		"bare",
		"bare"
	]);
	for (const name of [
		"cjsReading",
		"cjsNestedArrow",
		"cjsTwice",
		"cjsEvaluated",
		"cjsMethodReading",
		"cjsEscapedId"
	]) {
		expect(source()).toMatch(wrapped(name));
	}
});

it("should keep the wrapper on a CommonJS export the module may replace", () => {
	expect(commonJsReplacedCalls()).toEqual(["bare", "[object Undefined]"]);
});

it("should keep the wrapper on a CommonJS export another module may replace", () => {
	expect(commonJsWrittenOutsideCalls()).toEqual([
		"bare",
		"bare",
		"bare",
		"bare",
		"bare",
		"bare"
	]);
	for (const name of [
		"cjsWrittenDirect",
		"cjsWrittenBinding",
		"cjsWrittenObject",
		"cjsWrittenDefault",
		"cjsWrittenForwarded",
		"cjsWrittenNested"
	]) {
		expect(source()).toMatch(wrapped(name));
	}
});

it("should call a re-exported namespace as the bare call does", () => {
	expect(namespaceCall()).toBe(true);
});
