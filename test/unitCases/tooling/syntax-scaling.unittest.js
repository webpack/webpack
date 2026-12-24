"use strict";

const {
	enteredWithin,
	scalingRelation
} = require("../../helpers/syntaxInvariants/relations");

/** @typedef {import("../../helpers/syntaxInvariants/relations").CountedRange} CountedRange */

/**
 * @param {number} count how often the block was entered
 * @param {CountedRange[]} ranges what the run listed for its function
 * @param {boolean} listed whether the block is listed itself
 * @returns {import("../../helpers/syntaxInvariants/relations").RunCounts} what the run counted
 */
const run = (count, ranges, listed) => ({
	blocks: new Map(
		listed
			? [["block", { count, where: "a.js print, line 1", owner: "a.js print" }]]
			: []
	),
	enteredOf: () => enteredWithin(ranges, 20, 30)
});

describe("syntax scaling relation", () => {
	const outer = { start: 0, end: 100, count: 1300 };

	it("counts a block V8 left out as the code around it", () => {
		expect(enteredWithin([outer], 20, 30)).toBe(1300);
		expect(
			enteredWithin([outer, { start: 10, end: 40, count: 7 }], 20, 30)
		).toBe(7);
		expect(
			enteredWithin([outer, { start: 20, end: 30, count: 0 }], 20, 30)
		).toBe(0);
		expect(enteredWithin(undefined, 20, 30)).toBe(0);
	});

	it("reports what outgrows its input and not a block left out before", () => {
		const large = run(2598, [], true);
		expect(
			scalingRelation(
				(size) => (size === 64 ? run(0, [outer], false) : large),
				64
			)
		).toEqual([]);
		for (const [ranges, growth] of /** @type {[CountedRange[], string][]} */ ([
			[[{ ...outer, count: 600 }], "4.3"],
			[[], "Infinity"]
		])) {
			const reports = scalingRelation(
				(size) => (size === 64 ? run(0, ranges, false) : large),
				64
			);
			expect(reports.map(({ what }) => what)).toEqual([
				`a block is entered ${growth}× as often for twice the input`
			]);
		}
	});
});
