"use strict";

const createLazyTestEnv = require("../../helpers/createLazyTestEnv");
const { TestRunner } = require("../../harness/runner");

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
		it("opens a page", () => {
			const { _moduleScope: page } = new TestRunner({
				target: "web",
				outputDirectory: __dirname,
				testMeta: { category: "harness", name: "page-timers" },
				testConfig: {},
				webpackOptions: { target: "web" }
			});
			env.it("runs a timer while its page is open", async () => {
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

		const env = createLazyTestEnv();
	});

	it("does not run a timer after its test case ended", async () => {
		await wait(300);
		expect(fired).toEqual(["short"]);
	});
});
