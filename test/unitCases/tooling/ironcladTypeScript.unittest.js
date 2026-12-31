"use strict";

const childProcess = require("child_process");
const fs = require("fs");
const path = require("path");

const [major] = process.versions.node.split(".").map(Number);

// The compiler runs on the Node.js versions Binaryen does.
const describeCompiled = major >= 18 ? describe : describe.skip;
// The versions that run enums and parameter properties behind a flag.
const itTransformed = major >= 22 && major < 26 ? it : it.skip;

const FIXTURES = path.join(__dirname, "../../fixtures/ironclad-typescript");
const IRONCLAD = path.join(__dirname, "../../../tooling/ironclad");

describeCompiled("ironclad's TypeScript", () => {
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
	 * @param {boolean=} isDynamic whether files without a mode of their own are dynamic
	 * @returns {Promise<Record<string, () => unknown>>} what it exports, as `--dynamic` compiles it
	 */
	const runMixed = async (name, isDynamic) => {
		const { compileDynamic } = require("../../../tooling/ironclad/dynamic");
		const { instantiate } = require("../../../tooling/ironclad/dynamic/host");
		const {
			programUnits
		} = require("../../../tooling/ironclad/dynamic/program");

		const units = await programUnits(path.join(FIXTURES, name), isDynamic);
		const { exports } = instantiate(
			await compileDynamic(units, { optimize: false, isSplit: true })
		);
		return /** @type {Record<string, () => unknown>} */ (exports);
	};

	for (const name of [
		"forms",
		"generic-methods",
		"generics",
		"modules",
		"numbers",
		"shapes"
	]) {
		it(`compiles ${name}.ts to the bytes of ${name}.js`, async () => {
			const { instantiate } = require("../../../tooling/ironclad/instantiate");

			const typed = await compileFile(`pairs/${name}.ts`);
			const script = await compileFile(`pairs/${name}.js`);
			expect(Buffer.from(typed.binary).equals(Buffer.from(script.binary))).toBe(
				true
			);
			const exports = await instantiate(typed);
			const { main, "ironclad.liveBlocks": liveBlocks } =
				/** @type {Record<string, () => number>} */ (exports);
			const before = liveBlocks === undefined ? 0 : liveBlocks();
			expect(typeof main()).toBe("number");
			expect(liveBlocks === undefined ? 0 : liveBlocks()).toBe(before);
		}, 120000);
	}

	it("finds the files a TypeScript file imports, in either mode", async () => {
		const { instantiate } = require("../../../tooling/ironclad/instantiate");

		for (const name of ["main.ts", "cycle.ts"]) {
			const exports = await instantiate(await compileFile(`modules/${name}`));
			const { main } = /** @type {Record<string, () => number>} */ (exports);
			const { main: dynamic } = await runMixed(`modules/${name}`);
			expect(main()).toBe(await dynamic());
		}
	}, 240000);

	it("names the place in the file as written of what it refuses", async () => {
		const names = fs
			.readdirSync(path.join(FIXTURES, "refused"))
			.filter((name) => name.endsWith(".ts"));
		let found = "";
		for (const name of names) {
			found += `== ${name}\n`;
			try {
				await compileFile(`refused/${name}`);
				found += "compiled\n";
			} catch (err) {
				found += `${/** @type {Error} */ (err).message}\n`;
			}
		}
		expect(found).toBe(
			fs.readFileSync(path.join(FIXTURES, "refused/expected.txt"), "utf8")
		);
	}, 240000);

	it("mixes strict and dynamic files", async () => {
		const { run, wrong } = await runMixed("mixed/entry.ts");
		expect(await run()).toEqual([6, 3, 2, "<5>", 2, 8]);
		expect(await wrong()).toBe("TypeError");
	}, 240000);

	for (const name of [
		"requires.js",
		"syntax.ts",
		"traces.ts",
		"transforms.ts"
	]) {
		itTransformed(
			`runs ${name} as Node.js does`,
			() => {
				const compare = JSON.stringify(path.join(IRONCLAD, "dynamic/compare"));
				const file = JSON.stringify(path.join(FIXTURES, "node", name));
				const { stdout, stderr } = childProcess.spawnSync(
					process.execPath,
					[
						"--experimental-transform-types",
						"--no-warnings",
						"-e",
						`require(${compare}).compareDynamic(${file}, { optimize: false, isSplit: true }).then((found) => console.log(JSON.stringify(found)))`
					],
					{ encoding: "utf8" }
				);
				expect(stderr).toBe("");
				expect(stdout).toBe("[]\n");
			},
			240000
		);
	}
});
