"use strict";

const { fixture, unexplained } = require("../helpers/fixture");

describe("fixture runtime expectations", () => {
	const source = fixture("javascript", "minify-logical-guard-rest");
	const runtime =
		process.versions.bun !== undefined
			? "bun"
			: process.versions.deno !== undefined
				? "deno"
				: "node";
	/** @type {import("../helpers/fixture").KnownDifference} */
	const expected = {
		relation: "behavior",
		contains: "engine refusal",
		runtimes: [runtime],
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

	it("matches an expectation on its runtime", () => {
		expect(unexplained([finding], [expected], source)).toEqual([]);
	});

	it("still rejects a stale expectation on its runtime", () => {
		expect(unexplained([], [expected], source)).toEqual([
			"stale: behavior engine refusal"
		]);
	});

	it("does not match or stale-check another runtime's expectation", () => {
		/** @type {import("../helpers/fixture").KnownDifference} */
		const inactive = {
			...expected,
			runtimes: [runtime === "bun" ? "node" : "bun"]
		};
		expect(unexplained([], [inactive], source)).toEqual([]);
		expect(unexplained([finding], [inactive], source)).toEqual([
			"behavior [format] runs otherwise\nengine refusal"
		]);
	});
});
