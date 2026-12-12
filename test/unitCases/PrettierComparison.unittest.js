"use strict";

const {
	agree,
	compare,
	digest,
	failure
} = require("../helpers/prettierComparison");

/** @typedef {import("../helpers/prettierComparison").Outcome} Outcome */

describe("Prettier comparison gate", () => {
	/** @type {Outcome} */
	const ours = { kind: "code", text: "a" };
	/** @type {Outcome} */
	const reference = { kind: "code", text: "a\n" };
	const key = "fixture/width-80-tab-2";
	const source = "input";
	const expected = {
		sha256: digest(key, source, ours, reference),
		why: "The reference adds a final line break."
	};

	it("requires an exact record for an existing output difference", () => {
		expect(compare(key, source, ours, reference, expected)).toBe(false);
		expect(() => compare(key, source, ours, reference, undefined)).toThrow(
			"new Prettier difference"
		);
		expect(() =>
			compare(key, source, ours, reference, { ...expected, why: "" })
		).toThrow("needs an explanation");
	});

	it("rejects changes to either output, input or settings", () => {
		const changed = { ...ours, text: "b" };
		for (const [actual, rival] of [
			[changed, reference],
			[ours, changed]
		]) {
			expect(() => compare(key, source, actual, rival, expected)).toThrow(
				"changed Prettier difference"
			);
		}
		expect(() =>
			compare(key, "changed input", ours, reference, expected)
		).toThrow("changed Prettier difference");
		expect(() =>
			compare("other settings", source, ours, reference, expected)
		).toThrow("changed Prettier difference");
	});

	it("rejects a stale difference when the printers agree", () => {
		expect(compare(key, source, ours, ours, undefined)).toBe(true);
		expect(() => compare(key, source, ours, ours, expected)).toThrow(
			"stale Prettier difference"
		);
	});

	it("counts refusals without accepting internal failures or one-sided refusals", () => {
		const refused = failure(new SyntaxError("invalid input"));
		const failed = failure(new Error("internal failure"));
		expect(agree(refused, refused)).toBe(true);
		expect(agree(failed, failed)).toBe(false);
		expect(() =>
			compare(key, source, failed, failed, {
				sha256: digest(key, source, failed, failed),
				why: "An internal error"
			})
		).toThrow("formatter failure");
		expect(agree(ours, refused)).toBe(false);
		expect(compare(key, source, refused, refused, undefined)).toBe(true);
		expect(() => compare(key, source, refused, refused, expected)).toThrow(
			"stale Prettier difference"
		);
		expect(() => compare(key, source, ours, refused, undefined)).toThrow(
			"new Prettier difference"
		);
	});
});
