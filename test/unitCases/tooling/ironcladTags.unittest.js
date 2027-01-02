"use strict";

const fs = require("fs");
const path = require("path");

const [major] = process.versions.node.split(".").map(Number);

// The compiler runs on the Node.js versions Binaryen does.
const describeCompiled = major >= 18 ? describe : describe.skip;

const FIXTURES = path.join(__dirname, "../../fixtures/ironclad-tags");

describeCompiled("ironclad's ownership tags", () => {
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
	 * @returns {Promise<{ run: (value?: number) => unknown, modes: (string | undefined)[] }>} what it exports, each file's mode chosen by itself, and what runs owned
	 */
	const runMixed = async (name) => {
		const { compileDynamic } = require("../../../tooling/ironclad/dynamic");
		const { instantiate } = require("../../../tooling/ironclad/dynamic/host");
		const {
			programUnits
		} = require("../../../tooling/ironclad/dynamic/program");

		const units = await programUnits(path.join(FIXTURES, name), "automatic");
		const { exports } = instantiate(
			await compileDynamic(units, { optimize: false, isSplit: true })
		);
		return {
			run: /** @type {{ run: (value?: number) => unknown }} */ (exports).run,
			modes: units.map(({ isStrict }) =>
				isStrict === true ? "strict" : "dynamic"
			)
		};
	};

	for (const name of ["drops", "lending", "state"]) {
		it(`compiles ${name}.tags.js to the bytes of ${name}.js, typed`, async () => {
			const { instantiate } = require("../../../tooling/ironclad/instantiate");

			const tagged = await compileFile(`pairs/${name}.tags.js`);
			const typed = await compileFile(`pairs/${name}.js`);
			expect(Buffer.from(tagged.binary).equals(Buffer.from(typed.binary))).toBe(
				true
			);
			const exports = await instantiate(tagged);
			const { main } = /** @type {Record<string, () => number>} */ (exports);
			expect(main()).toBe(
				require(path.join(FIXTURES, `pairs/${name}.tags.js`)).main()
			);
		}, 120000);
	}

	it("tells what it refuses where the file as written has it", async () => {
		const names = fs
			.readdirSync(path.join(FIXTURES, "refused"))
			.filter((name) => name.endsWith(".js"));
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

	it("owns what has tags, and leaves the rest of the file to the collector", async () => {
		const { run, modes } = await runMixed("mixed/index.js");
		expect(run()).toEqual(require(path.join(FIXTURES, "mixed/index.js")).run());
		expect(modes).toContain("strict");
		expect(modes).toContain("dynamic");
	}, 120000);

	it("takes no sentence naming a tag for one", async () => {
		const { run, modes } = await runMixed("mixed/prose.js");
		expect(run(1)).toBe(2);
		expect(modes).toEqual(["dynamic"]);
	}, 120000);

	it("refuses what breaks a tag in a file of both modes, and a tag misspelled", async () => {
		await expect(runMixed("mixed/broken.js")).rejects.toThrow(
			/broken\.js:8:24: error\[E0596\]/
		);
		await expect(runMixed("mixed/misplaced.js")).rejects.toThrow(
			/misplaced\.js:4:4: `@borrow` names `\w+`, which is no parameter \(misplaced-tag\)/
		);
		await expect(runMixed("refused/tags.ts")).rejects.toThrow(
			/tags\.ts:3:5: `@borrow` says nothing in TypeScript: type it `Borrowed<T>` \(removed-marker\)/
		);
	}, 120000);

	it("writes each tag as the type that says the same", () => {
		const { withTags } = require("../../../tooling/ironclad/tags");

		expect(
			withTags(fs.readFileSync(path.join(FIXTURES, "forms/index.js"), "utf8"))
		).toBe(fs.readFileSync(path.join(FIXTURES, "forms/expected.js"), "utf8"));
	});
});
