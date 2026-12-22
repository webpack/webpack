"use strict";

const {
	numberingRelation
} = require("../../helpers/syntaxInvariants/relations");

/** @typedef {import("../../helpers/syntaxInvariants/relations").NumberedPath} NumberedPath */

/**
 * @param {number} ordinal the node's number
 * @param {number} start where it starts
 * @returns {NumberedPath} a one-character node
 */
const node = (ordinal, start) => ({
	type: () => 1,
	start: () => start,
	end: () => start + 1,
	ordinal: () => ordinal
});

const OVERFLOW_ERROR = new RangeError("Maximum call stack size exceeded");

/**
 * Overflows the stack as a deeply nested source does.
 * @returns {never} nothing, as it throws
 */
const overflow = () => {
	throw OVERFLOW_ERROR;
};

describe("the numbering relation", () => {
	it("should keep the nodes numbered twice where a later run overflows the stack", () => {
		const reports = numberingRelation({
			walk: (_types, visit) => {
				visit(node(1, 0));
				visit(node(1, 1));
			},
			print: overflow,
			types: { Node: 1 },
			walks: [{}]
		});
		expect(reports.map(({ repro }) => repro)).toEqual([
			"    1 is 1:0-1 and 1:1-2",
			"    1 is 1:0-1 and 1:1-2"
		]);
	});

	it("should keep the nodes numbered twice before the same run overflows", () => {
		const reports = numberingRelation({
			walk: () => {},
			print: (_types, visit) => {
				visit(node(1, 0));
				visit(node(1, 1));
				overflow();
			},
			types: { Node: 1 },
			walks: []
		});
		expect(reports.map(({ repro }) => repro)).toEqual([
			"    1 is 1:0-1 and 1:1-2",
			"    1 is 1:0-1 and 1:1-2"
		]);
	});

	it("should pass on an overflow where nothing was found", () => {
		expect(() =>
			numberingRelation({
				walk: overflow,
				print: () => {},
				types: { Node: 1 },
				walks: [{}]
			})
		).toThrow(OVERFLOW_ERROR);
	});
});
