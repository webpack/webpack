"use strict";

const childProcess = require("child_process");
const fs = require("fs");
const path = require("path");

const [major] = process.versions.node.split(".").map(Number);

// The modules of Node.js the compiler has are those of version 22 on Linux and
// macOS: messages and defaults differ elsewhere.
const describeCompiled =
	major >= 22 && process.platform !== "win32" ? describe : describe.skip;

const FIXTURES = path.join(__dirname, "../../fixtures/ironclad-node");
const DYNAMIC = path.join(__dirname, "../../../tooling/ironclad/dynamic");

// Compiles a program and runs it as `node` would.
const RUN = `
const { compileDynamic } = require(${JSON.stringify(DYNAMIC)});
const { instantiate } = require(${JSON.stringify(path.join(DYNAMIC, "host"))});
const { programUnits } = require(${JSON.stringify(path.join(DYNAMIC, "program"))});
(async () => {
	const units = await programUnits(process.argv[1]);
	instantiate(await compileDynamic(units, { optimize: false, isSplit: true }));
})();`;

describeCompiled("ironclad's modules of Node.js", () => {
	// Each program needs the library, built once from its sources.
	beforeAll(
		() => require("../../../tooling/ironclad/dynamic").loadLibrary(),
		300000
	);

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

	for (const name of fs.readdirSync(path.join(FIXTURES, "programs"))) {
		it(`ends as Node.js does when it runs programs/${name}`, () => {
			const file = path.join(FIXTURES, "programs", name);
			const [compiled, node] = [["-e", RUN, file], [file]].map((args) =>
				childProcess.spawnSync(process.execPath, args, { encoding: "utf8" })
			);
			expect(compiled.stdout).toBe(node.stdout);
			expect(node.stdout).toContain("exit");
			expect(compiled.status).toBe(node.status);
		}, 240000);
	}
});
