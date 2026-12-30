"use strict";

const childProcess = require("child_process");
const fs = require("fs");
const path = require("path");

const [major] = process.versions.node.split(".").map(Number);

// The compiler runs on the Node.js versions Binaryen does.
const describeCompiled = major >= 18 ? describe : describe.skip;

const FIXTURES = path.join(__dirname, "../../fixtures/ironclad-mixed");
const REFUSED = path.join(FIXTURES, "refused");
const IRONCLAD = path.join(__dirname, "../../../tooling/ironclad");

/**
 * @param {string} name a file of `refused/`
 * @param {boolean=} isDynamic whether a file that asks for no mode is dynamic
 * @returns {Promise<import("../../../tooling/ironclad/dynamic/index.js").DynamicModule>} it compiled, with the files it requires
 */
const compileRefused = async (name, isDynamic) => {
	const { compileDynamic } = require("../../../tooling/ironclad/dynamic");
	const { programUnits } = require("../../../tooling/ironclad/dynamic/program");

	return compileDynamic(
		await programUnits(path.join(REFUSED, name), isDynamic),
		{
			optimize: false,
			isSplit: true
		}
	);
};

describeCompiled("ironclad's programs of strict and dynamic files", () => {
	for (const name of fs
		.readdirSync(FIXTURES)
		.filter((name) => name.endsWith(".js"))) {
		it(`runs ${name} as Node.js does`, async () => {
			const {
				compareDynamic
			} = require("../../../tooling/ironclad/dynamic/compare");

			expect(
				await compareDynamic(path.join(FIXTURES, name), {
					optimize: false,
					isSplit: true
				})
			).toEqual([]);
		}, 240000);
	}

	it("throws a TypeError where a value does not fit a strict type", async () => {
		const { instantiate } = require("../../../tooling/ironclad/dynamic/host");

		// The file asks for the dynamic mode itself, so those that ask for none are strict.
		const { exports } = instantiate(
			await compileRefused("mismatches.js", false)
		);
		expect(/** @type {{ run: () => string[] }} */ (exports).run()).toEqual([
			"TypeError: gcd takes an i32 as `a`, not 1.5",
			'TypeError: gcd takes an i32 as `a`, not "4"',
			"TypeError: gcd takes an i32 as `b`, not undefined",
			"TypeError: gcd takes an i32 as `b`, not 4294967296",
			"TypeError: gcd takes an i32 as `a`, not NaN",
			"TypeError: gcd takes an i32 as `b`, not null",
			"TypeError: gcd takes an i32 as `a`, not #<Object>",
			6,
			"TypeError: flip takes a u8 as `byte`, not 256",
			"TypeError: flip takes a u8 as `byte`, not -1",
			"TypeError: not takes a boolean as `value`, not 0",
			'TypeError: mean takes a number as `a`, not "1"',
			"TypeError: mean takes a number as `a`, not true",
			"TypeError: join takes a string as `second`, not 1",
			"TypeError: join takes a string as `first`, not Symbol(s)",
			"TypeError: lengthOf takes a string or null as `text`, not undefined",
			"TypeError: ended takes a string or undefined as `end`, not null",
			'TypeError: wrong returned "text", not an i32 as its strict caller declares',
			"TypeError: wrong returned 1.5, not an i32 as its strict caller declares",
			"TypeError: wrong returned undefined, not an i32 as its strict caller declares",
			"none"
		]);
	}, 240000);

	it("refuses what cannot cross, with its place", async () => {
		await expect(compileRefused("shapes.js")).rejects.toThrow(
			[
				"shapes.js:58:20: `Point` does not enter a dynamic file: functions of numbers, strings and booleans do, and constants written with literals",
				"shapes.js:58:27: `apply` takes `(i32) => i32` as `run`, and only numbers, strings and booleans cross between strict and dynamic files",
				"shapes.js:58:34: `count` takes `Array<string>` as `items`, and only numbers, strings and booleans cross between strict and dynamic files",
				"shapes.js:58:47: `make` returns `Point`, and only numbers, strings and booleans cross between strict and dynamic files",
				"shapes.js:58:53: `names` does not enter a dynamic file: functions of numbers, strings and booleans do, and constants written with literals",
				"shapes.js:58:60: `wide` takes `i64` as `value`, and only smaller numbers, strings and booleans cross between strict and dynamic files"
			].join("\n")
		);
		await expect(compileRefused("untyped.js")).rejects.toThrow(
			"untyped.js:5:28: `../files/plain` is a dynamic file: take its functions at the top level with their types"
		);
		await expect(compileRefused("early.js")).rejects.toThrow(
			"a strict file's top-level code calls a dynamic file or the host, or throws"
		);
	}, 240000);

	it("reports what compiles strict, and what the rest needs first", () => {
		const run = (/** @type {string[]} */ ...args) =>
			childProcess.spawnSync(
				process.execPath,
				[path.join(IRONCLAD, "dynamic/report.js"), ...args],
				{ cwd: FIXTURES, encoding: "utf8" }
			).stdout;
		/** @type {import("../../../tooling/ironclad/dynamic/report.js").Report} */
		const made = JSON.parse(run("--json", "files", "report"));
		expect(made.totals).toEqual({
			files: 10,
			strictFiles: 7,
			functions: 50,
			strictFunctions: 35,
			dynamicFunctions: 15
		});
		const file = made.files.find(
			({ file }) => path.basename(file) === "steps.js"
		);
		expect(file).toMatchObject({ mode: "dynamic", failure: null });
		expect(run("--summary", "files")).toContain(
			"files/numbers.js: strict, 8 of 8 functions strict"
		);
	}, 240000);
});
