"use strict";

const fs = require("fs");
const path = require("path");

const [major, minor] = process.versions.node.split(".").map(Number);

// The compiler runs on the Node.js versions Binaryen does.
const describeCompiled = major >= 18 ? describe : describe.skip;
// The checker reads an ES module through `module.registerHooks`.
const describeChecked =
	major > 23 || (major === 23 && minor >= 5) || (major === 22 && minor >= 15)
		? describe
		: describe.skip;

const FIXTURES = path.join(__dirname, "../../fixtures/ironclad-esm");

/**
 * @param {string[]} args what Node.js is given
 * @returns {{ status: number | null, stdout: string, stderr: string }} how it ends
 */
const node = (args) =>
	require("child_process").spawnSync(process.execPath, args, {
		cwd: FIXTURES,
		encoding: "utf8"
	});

/**
 * @param {string} name a fixture
 * @returns {unknown} what its function returns in Node.js itself
 */
const nodeResult = (name) =>
	JSON.parse(
		node([
			"--input-type=module",
			"-e",
			`import * as all from ${JSON.stringify(
				require("url").pathToFileURL(path.join(FIXTURES, name)).href
			)}; console.log(JSON.stringify((all.run || all.main || all.default.main)()));`
		]).stdout
	);

describeCompiled("ironclad's ES modules", () => {
	/**
	 * @param {string} name a fixture
	 * @returns {ReturnType<typeof import("../../../tooling/ironclad/compile").compile>} it, compiled strict
	 */
	const compileFile = (name) => {
		const { compile } = require("../../../tooling/ironclad/compile");

		const file = path.join(FIXTURES, name);
		return compile(fs.readFileSync(file, "utf8"), path.basename(name), file);
	};

	/**
	 * @param {string} name a fixture
	 * @returns {Promise<{ result: unknown, modes: string[] }>} what its function returns, each file's mode chosen by itself, and what runs owned
	 */
	const runMixed = async (name) => {
		const { compileDynamic } = require("../../../tooling/ironclad/dynamic");
		const { instantiate } = require("../../../tooling/ironclad/dynamic/host");
		const {
			programUnits
		} = require("../../../tooling/ironclad/dynamic/program");

		const units = await programUnits(path.join(FIXTURES, name), "automatic");
		const { run, main } = /** @type {Record<string, () => unknown>} */ (
			instantiate(
				await compileDynamic(units, { optimize: false, isSplit: true })
			).exports
		);
		return {
			result: (run || main)(),
			modes: units.map(({ isStrict }) =>
				isStrict === true ? "strict" : "dynamic"
			)
		};
	};

	for (const name of ["index.mjs", "copied.js"]) {
		it(`compiles strict/${name} to what Node.js returns`, async () => {
			const { instantiate } = require("../../../tooling/ironclad/instantiate");

			const { main } = /** @type {Record<string, () => number>} */ (
				await instantiate(await compileFile(`strict/${name}`))
			);
			expect(main()).toBe(nodeResult(`strict/${name}`));
			expect((await runMixed(`strict/${name}`)).result).toBe(
				nodeResult(`strict/${name}`)
			);
		}, 240000);
	}

	for (const name of ["index.mjs", "cycle.mjs", "passed.mjs", "written.mjs"]) {
		it(`runs mixed/${name}, part owned and part the collector's, as Node.js does`, async () => {
			const { result, modes } = await runMixed(`mixed/${name}`);
			expect(result).toEqual(nodeResult(`mixed/${name}`));
			expect(modes).toContain("strict");
			expect(modes).toContain("dynamic");
		}, 240000);
	}

	it("keeps the exports of a TypeScript file of both kinds live", async () => {
		const { result, modes } = await runMixed("mixed/state.ts");
		expect(result).toEqual([1, 3, 1]);
		expect(modes).toContain("strict");
	}, 240000);

	it("names a class of another file by its own name in TypeScript too", async () => {
		const { instantiate } = require("../../../tooling/ironclad/instantiate");

		const { main } = /** @type {Record<string, () => number>} */ (
			await instantiate(await compileFile("strict/renamed.ts"))
		);
		expect(main()).toBe(12);
	}, 240000);

	it("tells what it refuses where the module as written has it", async () => {
		let found = "";
		for (const name of fs.readdirSync(path.join(FIXTURES, "refused")).sort()) {
			if (!/\.m?js$/.test(name) || name === "given.mjs") continue;
			found += `== ${name}\n`;
			try {
				await compileFile(`refused/${name}`);
				found += "compiled\n";
			} catch (err) {
				found += `${
					/** @type {Error} */ (err).message.replace(
						`${path.join(FIXTURES, "refused")}${path.sep}`,
						""
					)
				}\n`;
			}
		}
		expect(found).toBe(
			fs.readFileSync(path.join(FIXTURES, "refused/expected.txt"), "utf8")
		);
	}, 240000);
});

describeChecked("ironclad's checks of ES modules", () => {
	/**
	 * @param {string[]} args what the checker is given
	 * @returns {string} what it says, its columns one space apart
	 */
	const check = (...args) => {
		const { stdout, stderr } = node([
			"--expose-gc",
			path.join(__dirname, "../../../tooling/ironclad/instrument.js"),
			"--run",
			...args
		]);
		expect(stderr).toBe("");
		return stdout.replace(/ {2,}/g, " ");
	};

	it("finds what breaks a tag, where the module has it", () => {
		const said = check("checked/index.mjs");
		expect(said).toContain("13:15 error[E0596] `push` wrote through `list`");
		expect(said).toContain("index.mjs");
		expect(said).toContain("held-by-static");
	});

	it("counts what grows in modules imported and required", () => {
		expect(check("checked/index.mjs", "--leaks")).toMatch(
			/index\.mjs:20:12 .*\n.*kept\.mjs:8:16 /
		);
		const required = check("checked/required.js", "--leaks");
		expect(required).toContain("kept.mjs:8:16");
		expect(required).toContain(`${path.join("typed", "made.js")}:1:27`);
	});
});
