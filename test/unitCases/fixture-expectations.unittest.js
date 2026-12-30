"use strict";

const { fixture, unexplained } = require("../helpers/fixture");

describe("fixture expectations", () => {
	const source = fixture("javascript", "minify-logical-guard-rest");
	/** @type {import("../helpers/fixture").KnownDifference} */
	const expected = {
		relation: "behavior",
		contains: "engine refusal",
		why: "known engine refusal"
	};
	const finding = {
		preset: "format",
		report: {
			relation: "behavior",
			what: "runs otherwise",
			repro: "engine refusal"
		}
	};

	it("matches an expected finding", () => {
		expect(unexplained([finding], [expected], source)).toEqual([]);
	});

	it("rejects a stale expectation", () => {
		expect(unexplained([], [expected], source)).toEqual([
			"stale: behavior engine refusal"
		]);
	});
});
