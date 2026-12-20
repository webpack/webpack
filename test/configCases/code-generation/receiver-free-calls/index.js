import {
	calls,
	commonJsCalls,
	declarationCalls,
	namespaceCall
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
	expect(declarationCalls()).toEqual([6, 1, 5, 7, "bare"]);
	for (const name of ["declared", "reexported"]) {
		expect(source()).not.toMatch(wrapped(name));
	}
	// one written later, or in a module calling eval(), keeps it
	for (const name of ["rewritten", "evaluated"]) {
		expect(source()).toMatch(wrapped(name));
	}
});

it("should keep the wrapper on a CommonJS export", () => {
	expect(commonJsCalls()).toEqual([10]);
	expect(source()).toMatch(wrapped("forwarded"));
});

it("should call a re-exported namespace as the bare call does", () => {
	expect(namespaceCall()).toBe(true);
});
