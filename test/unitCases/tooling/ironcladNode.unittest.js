"use strict";

const childProcess = require("child_process");
const fs = require("fs");
const os = require("os");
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

const compiler = ["clang", "gcc"].find(
	(name) => childProcess.spawnSync(name, ["--version"]).status === 0
);
const itNative = compiler !== undefined ? it : it.skip;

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

	/**
	 * @param {string} name a fixture whose exports are functions taking nothing
	 * @returns {string} it as a program that writes what each returns
	 */
	const programOf = (name) =>
		`${fs.readFileSync(path.join(FIXTURES, name), "utf8")}
(async () => {
	for (const [name, run] of Object.entries(module.exports)) {
		console.log(name, JSON.stringify(await run()));
	}
})();`;

	for (const name of [
		"native-processes.js",
		"native-sockets.js",
		"programs/uncaught.js"
	]) {
		itNative(
			`builds a native program of ${name} that writes what Node.js does`,
			async () => {
				const { buildProgram } = require("../../../tooling/ironclad/native");

				const directory = fs.mkdtempSync(
					path.join(os.tmpdir(), "ironclad-test-")
				);
				try {
					const source = path.join(directory, "program.js");
					const output = path.join(directory, "program");
					fs.writeFileSync(
						source,
						name.startsWith("programs/")
							? fs.readFileSync(path.join(FIXTURES, name), "utf8")
							: programOf(name)
					);
					// Not optimized: the C compiler takes most of the time.
					await buildProgram(source, output, { compiler, level: "-O0" });
					const native = childProcess.spawnSync(output, { encoding: "utf8" });
					const node = childProcess.spawnSync(process.execPath, [source], {
						encoding: "utf8"
					});
					expect(native.stdout).toBe(node.stdout);
					expect(node.stdout).not.toBe("");
					expect(native.status).toBe(node.status);
				} finally {
					fs.rmSync(directory, { recursive: true });
				}
			},
			240000
		);
	}

	itNative(
		"builds a native program of strict and dynamic files, each calling through a table of its own",
		async () => {
			const { buildProgram } = require("../../../tooling/ironclad/native");

			const directory = fs.mkdtempSync(
				path.join(os.tmpdir(), "ironclad-test-")
			);
			try {
				const source = path.join(FIXTURES, "strict/main.js");
				const output = path.join(directory, "program");
				await buildProgram(source, output, { compiler, level: "-O0" });
				const native = childProcess.spawnSync(output, { encoding: "utf8" });
				const node = childProcess.spawnSync(process.execPath, [source], {
					encoding: "utf8"
				});
				expect(native.stdout).toBe(node.stdout);
				expect(node.stdout).toBe("22,44,66 5\n");
				expect(native.status).toBe(0);
			} finally {
				fs.rmSync(directory, { recursive: true });
			}
		},
		240000
	);

	for (const name of fs.readdirSync(path.join(FIXTURES, "programs"))) {
		it(`ends as Node.js does when it runs programs/${name}`, () => {
			const file = path.join(FIXTURES, "programs", name);
			const [compiled, node] = [["-e", RUN, file], [file]].map((args) =>
				childProcess.spawnSync(process.execPath, args, { encoding: "utf8" })
			);
			expect(compiled.stdout).toBe(node.stdout);
			expect(node.stdout).not.toBe("");
			expect(compiled.status).toBe(node.status);
		}, 240000);
	}
});
