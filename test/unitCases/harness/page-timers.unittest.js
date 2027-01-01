"use strict";

const { TestRunner } = require("../../harness/runner");
const { closePages } = require("../../helpers/pageTimers");

/**
 * @param {number} ms how long to wait
 * @returns {Promise<void>} settled once the time has passed
 */
const wait = (ms) =>
	new Promise((resolve) => {
		setTimeout(resolve, ms);
	});

describe("page timers", () => {
	/** @type {string[]} */
	const fired = [];

	describe("a test case", () => {
		afterAll(closePages);

		it("runs a timer while its page is open", async () => {
			const { _moduleScope: page } = new TestRunner({
				target: "web",
				outputDirectory: __dirname,
				testMeta: { category: "harness", name: "page-timers" },
				testConfig: {},
				webpackOptions: { target: "web" }
			});
			page.setTimeout(
				(/** @type {string} */ name) => fired.push(name),
				1,
				"short"
			);
			page.setTimeout(() => fired.push("long"), 200);
			await wait(50);
			expect(fired).toEqual(["short"]);
		});
	});

	it("does not run a timer after its test case ended", async () => {
		await wait(300);
		expect(fired).toEqual(["short"]);
	});
});
