"use strict";

const {
	applyIgnores,
	findIgnores
} = require("../../../tooling/type-coverage-ignore");

/** @typedef {{ line: number, kind: import("../../../tooling/type-coverage-ignore").IgnoredKind }} Spot */

/**
 * @param {string[]} lines the source's lines
 * @param {Spot[]} spots the spots in it
 * @returns {{ kept: Spot[], unused: number[], malformed: number[] }} what is left, by line
 */
const run = (lines, spots) => {
	const { ignores, malformed } = findIgnores(lines.join("\n"));
	const { kept, unused } = applyIgnores(spots, ignores, (spot) => spot.kind);
	return { kept, unused: unused.map(({ line }) => line), malformed };
};

describe("type-coverage-ignore", () => {
	it("excuses one spot of every kind on the next line", () => {
		for (const kind of /** @type {const} */ ([
			"any",
			"unknown",
			"object",
			"Function",
			"untyped"
		])) {
			expect(
				run(
					[`// types-coverage-ignore ${kind}: a reason`, "code"],
					[{ line: 2, kind }]
				)
			).toEqual({ kept: [], unused: [], malformed: [] });
		}
	});

	it("covers the block comment below it, but one spot only", () => {
		expect(
			run(
				[
					"// types-coverage-ignore object: a reason",
					"/**",
					" * @typedef {object | object} A",
					" */",
					"/** @typedef {object} B */"
				],
				[
					{ line: 3, kind: "object" },
					{ line: 3, kind: "object" },
					{ line: 5, kind: "object" }
				]
			).kept
		).toEqual([
			{ line: 3, kind: "object" },
			{ line: 5, kind: "object" }
		]);
	});

	it("stacks comments, one per spot", () => {
		expect(
			run(
				[
					"// types-coverage-ignore any: a reason",
					"// types-coverage-ignore object: another reason",
					"code"
				],
				[
					{ line: 3, kind: "object" },
					{ line: 3, kind: "any" }
				]
			)
		).toEqual({ kept: [], unused: [], malformed: [] });
	});

	it("reports a comment of another kind, or over nothing, as unused", () => {
		expect(
			run(
				[
					"// types-coverage-ignore any: a reason",
					"code",
					"// types-coverage-ignore any: a reason"
				],
				[{ line: 2, kind: "object" }]
			)
		).toEqual({
			kept: [{ line: 2, kind: "object" }],
			unused: [1, 3],
			malformed: []
		});
	});

	it("reads no comment inside a template literal", () => {
		const source = [
			"const text = `",
			"// types-coverage-ignore any: text",
			"`;",
			"// types-coverage-ignore any: a reason",
			"code"
		].join("\n");
		expect(
			findIgnores(source, [[1, 3]]).ignores.map(({ line }) => line)
		).toEqual([4]);
	});

	it("refuses a comment without a kind or a reason", () => {
		expect(
			run(
				[
					"// types-coverage-ignore",
					"// types-coverage-ignore object",
					"// types-coverage-ignore object: ",
					"// types-coverage-ignore string: a reason"
				],
				[]
			).malformed
		).toEqual([1, 2, 3, 4]);
	});

	it("reads no comment in a quoted string of several lines", () => {
		const source = [
			'const text = "\\',
			"// types-coverage-ignore any: example\\",
			"// types-coverage-ignore nothing\\",
			'";'
		].join("\n");
		expect(findIgnores(source, [[1, 4]])).toEqual({
			ignores: [],
			malformed: []
		});
	});

	it("reads a comment after one ending in a backslash", () => {
		for (const before of [
			"// a path ends in \\",
			"const example = 1; // a path ends in \\"
		]) {
			expect(
				run(
					[before, "// types-coverage-ignore any: a reason", "code"],
					[{ line: 3, kind: "any" }]
				)
			).toEqual({ kept: [], unused: [], malformed: [] });
		}
	});
});
