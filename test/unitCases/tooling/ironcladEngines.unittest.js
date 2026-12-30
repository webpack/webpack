"use strict";

const childProcess = require("child_process");
const path = require("path");

const [major] = process.versions.node.split(".").map(Number);

// The compiler runs on the Node.js versions Binaryen does.
const describeCompiled = major >= 18 ? describe : describe.skip;

const CHECKOUT = path.join(__dirname, "../../fixtures/ironclad-engines");
const RUNNER = path.join(
	__dirname,
	"../../../tooling/ironclad/dynamic/engines.js"
);

describeCompiled("ironclad's runner of other engines' tests", () => {
	/**
	 * @param {string[]} args its arguments
	 * @returns {string[]} the lines it prints
	 */
	const run = (args) =>
		childProcess
			.execFileSync(process.execPath, [RUNNER, ...args], {
				encoding: "utf8",
				env: { ...process.env, JOBS: "1", NODE_OPTIONS: "" }
			})
			.trim()
			.split("\n")
			.map((line) => line.replace(/ {2,}/g, " "));

	it("counts only what passes on Node.js", () => {
		expect(run(["quickjs", CHECKOUT, "passes.js", "engine-only.js"])).toEqual([
			"1 of 2 do not count",
			"all 1 / 1 100.0%"
		]);
	}, 240000);

	it("runs tests that import helpers and wait", () => {
		expect(run(["core-js", CHECKOUT])).toEqual([
			"0 of 1 do not count",
			"all 1 / 1 100.0%"
		]);
	}, 240000);
});
