"use strict";

const childProcess = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

const [major] = process.versions.node.split(".").map(Number);

// The compiler runs on the Node.js versions Binaryen does.
const describeCompiled = major >= 18 ? describe : describe.skip;

const FIXTURES = path.join(__dirname, "../../fixtures/ironclad-modes");
const IRONCLAD = path.join(__dirname, "../../../tooling/ironclad");

/**
 * @param {string} name a fixture
 * @returns {Promise<import("../../../tooling/ironclad/dynamic/index.js").DynamicModule>} it compiled, each part as its types say
 */
const compileFile = async (name) => {
	const { compileDynamic } = require("../../../tooling/ironclad/dynamic");
	const { programUnits } = require("../../../tooling/ironclad/dynamic/program");

	return compileDynamic(
		await programUnits(path.join(FIXTURES, name), "automatic"),
		{ optimize: false, isSplit: true }
	);
};

describeCompiled("ironclad's choice of a mode by types", () => {
	for (const name of [
		"effects.js",
		"index.js",
		"reached.js",
		"state.js",
		"together.js"
	]) {
		it(`runs ${name} as Node.js does, the collector at every chance too`, async () => {
			const {
				compareDynamic
			} = require("../../../tooling/ironclad/dynamic/compare");

			for (const collectsEvery of [0, 1]) {
				expect(
					await compareDynamic(
						path.join(FIXTURES, name),
						{ optimize: false, isSplit: true },
						{ collectsEvery },
						"automatic"
					)
				).toEqual([]);
			}
		}, 240000);
	}

	/** @type {[string, string[]][]} */
	const parsers = [
		[
			"css.js",
			[
				"heldForLayerGather",
				"streamActivate",
				"streamFinishBlock",
				"streamKeepsDeclarations",
				"streamOnNode"
			]
		],
		["callbacks.js", []],
		["html.js", ["enterNode", "exitNode", "walkRun"]],
		["javascript.js", []],
		["markdown.js", []]
	];
	for (const [name, stubs] of parsers) {
		it(`builds the trees Node.js does with the parser of parsers/${name}`, async () => {
			const {
				compareDynamic
			} = require("../../../tooling/ironclad/dynamic/compare");

			expect(
				await compareDynamic(
					path.join(FIXTURES, "parsers", name),
					{ optimize: false, isSplit: true, stubs },
					{},
					"automatic"
				)
			).toEqual([]);
		}, 480000);
	}

	it("splits each file into what is typed with ownership and the rest", async () => {
		const {
			programUnits
		} = require("../../../tooling/ironclad/dynamic/program");

		/**
		 * @param {string} name a fixture
		 * @returns {Promise<string[]>} the parts of its files that are code
		 */
		const partsOf = async (name) =>
			(await programUnits(path.join(FIXTURES, name), "automatic"))
				.filter(
					({ isLibrary, code }) =>
						isLibrary !== true && code.trim() !== "module.exports = {};"
				)
				.map(
					({ file, isStrict }) =>
						`${path.basename(file)}: ${isStrict ? "ownership" : "collector"}`
				)
				.sort();
		await expect(partsOf("index.js")).resolves.toEqual([
			"index.js: collector",
			"lists.js: ownership",
			"owned.js: ownership",
			"tree.js: collector",
			"tree.js: ownership"
		]);
		await expect(partsOf("typed.ts")).resolves.toEqual([
			"typed.ts: collector",
			"typed.ts: ownership"
		]);
		// Without an ownership type there is nothing to own.
		await expect(partsOf("../ironclad-automatic/objects.js")).resolves.toEqual([
			"objects.js: collector",
			"points.js: collector"
		]);
	}, 240000);

	it("compiles a TypeScript file of both", async () => {
		const { instantiate } = require("../../../tooling/ironclad/dynamic/host");

		const { exports } = instantiate(await compileFile("typed.ts"));
		expect(/** @type {{ run: () => unknown[] }} */ (exports).run()).toEqual([
			5,
			{ at: 5, text: "5" }
		]);
	}, 240000);

	it("refuses what breaks ownership, or what both sides would keep", async () => {
		await expect(compileFile("refused/broken.js")).rejects.toThrow(
			"broken.js:17:2: error[E0594]: cannot assign to `box.text`, which is behind a `&` reference"
		);
		await expect(compileFile("refused/shared.js")).rejects.toThrow(
			"shared.js:7:1: owned and dynamic code both use `sizes`: let one of them keep it, and the other ask it through a function"
		);
		await expect(compileFile("refused/exported.js")).rejects.toThrow(
			"exported.js:7:1: `texts` is owned, and dynamic code uses it: ask for it through a function"
		);
		await expect(compileFile("refused/untyped.js")).rejects.toThrow(
			"untyped.js:6:1: owned code calls `plain`, which needs a type for each parameter and for what it returns"
		);
		await expect(compileFile("refused/unnamed.js")).rejects.toThrow(
			"unnamed.js:10:1: what has an ownership type is declared at the top of its file, then exported by its name"
		);
		await expect(compileFile("refused/module.mjs")).rejects.toThrow(
			"module.mjs: a JavaScript module has no ownership types or tags: write it as CommonJS or as TypeScript"
		);
	}, 240000);

	it("compiles by types, or all of a program one way when asked", () => {
		const directory = fs.mkdtempSync(path.join(os.tmpdir(), "ironclad-"));
		/**
		 * @param {string[]} args what `compile.js` is given
		 * @returns {{ stdout: string, stderr: string, status: number | null }} what came of it
		 */
		const run = (...args) =>
			childProcess.spawnSync(
				process.execPath,
				[
					path.join(IRONCLAD, "compile.js"),
					...args,
					"-o",
					path.join(directory, "made.wasm")
				],
				{ cwd: FIXTURES, encoding: "utf8" }
			);
		try {
			const made = run("--report", "together.js");
			expect(made.stderr).toBe("");
			expect(made.stdout).toContain("  countDigits: ownership\n");
			expect(made.stdout).toContain("  describeAll: dynamic: ");
			expect(made.stdout).toContain("together.js: 0 of 2 functions strict\n");
			// No part of such a program is left to the collector.
			expect(run("--strict", "together.js").status).toBe(1);
			expect(run("--strict", "../ironclad-mixed/files/numbers.js").status).toBe(
				0
			);
			expect(run("--strict", "--dynamic", "together.js").stderr).toContain(
				"usage: "
			);
		} finally {
			fs.rmSync(directory, { recursive: true });
		}
	}, 240000);
});
