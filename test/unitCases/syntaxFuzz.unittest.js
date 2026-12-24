"use strict";

const { fuzzSyntax } = require("../helpers/syntaxFuzz");

/** @typedef {import("../helpers/syntaxInvariants/index").SyntaxInvariants} SyntaxInvariants */
/** @typedef {import("../helpers/syntaxInvariants/relations").Report} Report */

/**
 * A syntax whose one printer prints a source as it is and whose second
 * compressing pass of a non-empty output drops its last character.
 * @type {SyntaxInvariants}
 */
const syntax = {
	printers: () => [
		{
			name: "default",
			minify: (source) => source,
			says: (text) => text,
			keeps: (text, printed) =>
				printed.length === 0
					? []
					: [
							{
								relation: "second pass",
								what: "shrinks, -1 B",
								repro: `    ${printed}`,
								again: { pass: "compressed", text: printed.slice(0, -1) }
							}
						]
		}
	],
	spans: () => [],
	slices: () => [],
	lifecycle: () => [],
	digest: (source) => source,
	respellings: () => [],
	cuts: () => []
};

describe("syntaxFuzz", () => {
	/** @type {Record<string, string | undefined>} */
	const saved = {};

	// The workflow's settings would change which sources the run samples.
	beforeEach(() => {
		for (const name of [
			"FUZZ_SEED",
			"FUZZ_RUNS",
			"FUZZ_FINDINGS",
			"FUZZ_SIZE",
			"FUZZ_REPORT"
		]) {
			saved[name] = process.env[name];
			delete process.env[name];
		}
	});

	afterEach(() => {
		for (const [name, value] of Object.entries(saved)) {
			if (value === undefined) delete process.env[name];
			else process.env[name] = value;
		}
	});

	it("shows the pass a relation ran again, not a reprint", async () => {
		await expect(fuzzSyntax(syntax, ["a"], { maxLength: 1 })).rejects.toThrow(
			/then compressed again, as JSON strings:\n\n```\nsource: {2}"a"\nprinted: "a"\nagain: {3}""\n```\n\nThe two prints part at offset 0: "a" became ""\./
		);
	});

	it("joins up to the whole length only where asked", async () => {
		const longest = async () => {
			let length = 0;
			await fuzzSyntax(
				{
					...syntax,
					printers: (source) => {
						length = Math.max(length, source.length);
						return [];
					}
				},
				["a"]
			);
			return length;
		};

		expect(await longest()).toBe(10);

		process.env.FUZZ_SIZE = "max";

		expect(await longest()).toBe(32);
	});
});
