"use strict";

const { numberToIdentifier } = require("../../lib/template/Template");
const numberHash = require("../../lib/ids/numberHash");

describe("numberHash", () => {
	for (const n of [10, 100, 1000, 10000]) {
		it("should eventually fill nearly the complete range up to n", () => {
			/** @type {Set<number>} */
			const set = new Set();
			for (let i = 0; i < n * 200; i++) {
				set.add(numberHash(numberToIdentifier(i), n));
				if (set.size >= n - 1) break;
			}
			expect(set.size).toBeGreaterThanOrEqual(n - 1);
		});
	}
});
