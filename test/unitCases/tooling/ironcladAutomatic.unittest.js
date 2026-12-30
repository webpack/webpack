"use strict";

const childProcess = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

const [major] = process.versions.node.split(".").map(Number);

// The compiler runs on the Node.js versions Binaryen does.
const describeCompiled = major >= 18 ? describe : describe.skip;

const FIXTURES = path.join(__dirname, "../../fixtures/ironclad-automatic");
const IRONCLAD = path.join(__dirname, "../../../tooling/ironclad");

/**
 * @param {string} name a fixture
 * @returns {Promise<Record<string, string>>} by the name of each of its functions, why it is dynamic, `strict` when it is not
 */
const chosen = async (name) => {
	const {
		splitAutomatic
	} = require("../../../tooling/ironclad/dynamic/automatic");
	const { programUnits } = require("../../../tooling/ironclad/dynamic/program");

	const { choices } = await splitAutomatic(
		await programUnits(path.join(FIXTURES, name))
	);
	return Object.fromEntries(
		[...choices.values()]
			.flat()
			.map(({ name, reason }) => [
				name,
				reason === null ? "strict" : reason.message
			])
	);
};

describeCompiled("ironclad's choice of a mode for each function", () => {
	it.each(["numbers.js", "order.js", "state.js", "texts.js", "types.js"])(
		"runs %s as Node.js does, with the collector at every chance too",
		async (name) => {
			const {
				compareDynamic
			} = require("../../../tooling/ironclad/dynamic/compare");

			for (const collectsEvery of [0, 1, 7]) {
				expect(
					await compareDynamic(
						path.join(FIXTURES, name),
						{ optimize: false, isSplit: true },
						{ collectsEvery }
					)
				).toEqual([]);
			}
		},
		240000
	);

	it("takes strict what a caller cannot tell, and says why the rest is not", async () => {
		const noTypes =
			"give each parameter and the result a type, `@param {number} name` and `@returns {string}`";

		await expect(chosen("types.js")).resolves.toEqual({
			product: "strict",
			turned: "strict",
			edges: "strict",
			hash: "strict",
			nextSpace: "strict",
			unitsBeforeSpace: "strict",
			wrong: "strict",
			sum: "it takes or gives `Array<f64>`: only numbers, strings and booleans go over",
			show: noTypes
		});
		await expect(chosen("state.js")).resolves.toEqual({
			counted: "it writes `count`, a variable of the module",
			deep: "it may call itself, and past the end of the stack a dynamic function throws a `RangeError`",
			aligned: "strict",
			bracketed: "strict",
			added: "strict",
			replaced: "`replaced` is given another value here",
			viaReplaced: "it calls `replaced`, which stays dynamic",
			counting: "its `arguments` are not known before it runs"
		});
		await expect(chosen("order.js")).resolves.toEqual({
			steps:
				"`STEP` is a variable of the module: pass it as an argument, or make it a `const` of a number, a string or a boolean at the top of the file"
		});
		const texts = await chosen("texts.js");
		expect(texts.given).toBe(
			"it has no loop and calls no built-in: entering strict code costs as much as it does"
		);
		expect(texts.dashed).toBe("strict");
	}, 60000);

	it("splits a module, and leaves the types of a file that asks for a mode alone", async () => {
		const { compileDynamic } = require("../../../tooling/ironclad/dynamic");
		const { instantiate } = require("../../../tooling/ironclad/dynamic/host");
		const {
			programUnits
		} = require("../../../tooling/ironclad/dynamic/program");

		await expect(chosen("shapes.mjs")).resolves.toEqual({
			dashes: "strict",
			area: "strict",
			doubled: "strict"
		});
		await expect(chosen("marked.js")).resolves.toEqual({});
		const { exports } = instantiate(
			await compileDynamic(
				await programUnits(path.join(FIXTURES, "modules.js")),
				{ optimize: false, isSplit: true }
			)
		);
		await expect(
			/** @type {{ run: () => Promise<unknown[]> }} */ (exports).run()
		).resolves.toEqual([2, 6, "0222", "abab", ["area", "default", "doubled"]]);
	}, 240000);

	it("compiles a program without types to the same bytes", async () => {
		const { compileDynamic } = require("../../../tooling/ironclad/dynamic");
		const {
			programUnits
		} = require("../../../tooling/ironclad/dynamic/program");

		const units = await programUnits(
			path.join(FIXTURES, "../ironclad-dynamic/language.js")
		);
		const options = { optimize: false, isSplit: true };
		const automatic = await compileDynamic(units, options);
		const dynamic = await compileDynamic(
			units.map((unit) => ({ ...unit, isAutomatic: false })),
			options
		);
		expect(Buffer.from(automatic.binary).equals(dynamic.binary)).toBe(true);
	}, 240000);

	it("reports a program as it was compiled", () => {
		const output = path.join(
			fs.mkdtempSync(path.join(os.tmpdir(), "ironclad-")),
			"state.wasm"
		);
		const { stdout } = childProcess.spawnSync(
			process.execPath,
			[
				path.join(IRONCLAD, "compile.js"),
				"--dynamic",
				"--report",
				"state.js",
				"-o",
				output
			],
			{ cwd: FIXTURES, encoding: "utf8" }
		);
		expect(fs.existsSync(output)).toBe(true);
		fs.rmSync(path.dirname(output), { recursive: true });
		expect(stdout).toContain("state.js: 3 of 16 functions strict\n");
		expect(stdout).toContain(
			"  counted: dynamic: 12:33: it writes `count`, a variable of the module: count++;"
		);
		expect(stdout).toContain("  aligned: strict\n");
		expect(stdout).toContain("\n3 of 16 functions are strict, 13 dynamic.\n");
	}, 240000);
});
