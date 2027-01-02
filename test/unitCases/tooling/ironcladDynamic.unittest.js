"use strict";

const childProcess = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

const [major] = process.versions.node.split(".").map(Number);

// The compiler runs on the Node.js versions Binaryen does.
const describeCompiled = major >= 18 ? describe : describe.skip;

const FIXTURES = path.join(__dirname, "../../fixtures/ironclad-dynamic");

const compiler = ["clang", "gcc"].find(
	(name) => childProcess.spawnSync(name, ["--version"]).status === 0
);
const itNative =
	compiler !== undefined && process.platform !== "win32" ? it : it.skip;

describeCompiled("ironclad's dynamic mode", () => {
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

			// Beside the library's module and not optimized, which compiles far
			// faster; one program is compiled as it would ship.
			const isShipped = name === "language.js";
			expect(
				await compareDynamic(path.join(FIXTURES, name), {
					optimize: isShipped,
					isSplit: !isShipped
				})
			).toEqual([]);
		}, 240000);
	}

	it("keeps what only old values hold, however it was written there", async () => {
		const {
			compareDynamic
		} = require("../../../tooling/ironclad/dynamic/compare");

		// At every chance each value is old before anything could lose it, so some
		// writes have to end between two collections.
		for (const name of ["collector.js", "collector-once.js"]) {
			for (const collectsEvery of [3, 17, 41]) {
				expect(
					await compareDynamic(
						path.join(FIXTURES, name),
						{ optimize: false, isSplit: true },
						{ collectsEvery }
					)
				).toEqual([]);
			}
		}
	}, 240000);

	it("tells the calls of an error however the program is compiled", async () => {
		const {
			compareDynamic
		} = require("../../../tooling/ironclad/dynamic/compare");

		for (const name of [
			"stacks.js",
			"stacks-evaluated.js",
			"stacks-sites.js"
		]) {
			expect(await compareDynamic(path.join(FIXTURES, name))).toEqual([]);
			for (const collectsEvery of [1, 3, 17, 41]) {
				expect(
					await compareDynamic(
						path.join(FIXTURES, name),
						{ optimize: false, isSplit: true },
						{ collectsEvery }
					)
				).toEqual([]);
			}
		}
	}, 240000);

	it("leaves out a call that may stand in two places", async () => {
		const { compileDynamic } = require("../../../tooling/ironclad/dynamic");
		const { instantiate } = require("../../../tooling/ironclad/dynamic/host");

		// Binaryen writes branches alike as one, but no line may be another's.
		const { exports } = instantiate(
			await compileDynamic([
				{
					file: "a.js",
					goal: "commonjs",
					code: `const fail = (x) => { throw new Error(x); };
function pick(a, x) {
	if (a === 1) {
		return fail(x);
	}
	if (a === 2) {
		return fail(x);
	}
	return a === 3
		? fail(x)
		: fail(x);
}
exports.run = (a) => {
	try {
		pick(a, "text");
	} catch (error) {
		return error.stack;
	}
};`
				}
			])
		);
		const { run } = /** @type {{ run: (a: number) => string }} */ (exports);
		const lines = [1, 2, 3, 4].map((a) =>
			run(a)
				.split("\n")
				.filter((line) => line.includes("pick"))
		);
		expect(lines).toEqual([
			["    at pick (a.js:4:10)"],
			["    at pick (a.js:7:10)"],
			[],
			[]
		]);
	}, 240000);

	it("carries the calls of no error that nothing asks for them", async () => {
		const { compileDynamic } = require("../../../tooling/ironclad/dynamic");
		const { hasSites } = require("../../../tooling/ironclad/dynamic/sites");

		for (const [code, has] of /** @type {const} */ ([
			['console.log("hi");', false],
			["try { null.x; } catch (error) { console.log(error.stack); }", true]
		])) {
			const { binary } = await compileDynamic([
				{ code, file: "a.js", goal: "commonjs" }
			]);
			expect(hasSites(new WebAssembly.Module(binary))).toBe(has);
		}
	}, 240000);

	it("tells calls from when evaluated code first asks for them", async () => {
		const { compileDynamic } = require("../../../tooling/ironclad/dynamic");
		const { instantiate } = require("../../../tooling/ironclad/dynamic/host");

		const { exports } = instantiate(
			await compileDynamic(
				[
					{
						file: "a.js",
						goal: "commonjs",
						code: `const early = (0, eval)("(function early() { null.x; })");
const run = (from, read) => {
	try {
		from();
	} catch (error) {
		return read(error);
	}
};
exports.run = (name) => {
	const before = run(early, (error) => error[name]);
	const read = (0, eval)("(function (error) { return error.stack; })");
	const late = (0, eval)("(function late() { null.x; })");
	return [before, run(early, read), run(late, read)];
};`
					}
				],
				{ optimize: false, isSplit: true }
			)
		);
		const { run } = /** @type {{ run: (name: string) => string[] }} */ (
			exports
		);
		const message =
			"TypeError: Cannot read properties of null (reading 'x')\n    at ";
		// What was compiled before says nothing of where it stands.
		expect(run("stack")).toEqual([
			message.slice(0, message.indexOf("\n")),
			`${message}run (a.js:4:3)\n    at exports.run (a.js:13:18)`,
			`${message}late (eval at exports.run (a.js:12:24), <anonymous>:1:25)\n    at run (a.js:4:3)\n    at exports.run (a.js:13:36)`
		]);
	}, 240000);

	it("keeps the functions and exports Node.js is given", async () => {
		const { compileDynamic } = require("../../../tooling/ironclad/dynamic");
		const { instantiate } = require("../../../tooling/ironclad/dynamic/host");

		const compiled = await compileDynamic(
			[
				{
					file: "module.mjs",
					goal: "module",
					code: `export const make = (i) => { const own = { list: [i] }; return () => own.list.length + i; };
export const churn = () => { let last; for (let i = 0; i < 200; i++) last = { a: [i] }; return last.a[0]; };
export { make as again };
export default class { static name2 = this.name; }`
				}
			],
			{ optimize: false, isSplit: true }
		);
		for (const collectsEvery of [1, 7]) {
			const { again, make, churn } =
				/** @type {{ again: (i: number) => () => number, make: (i: number) => () => number, churn: () => number }} */ (
					instantiate(compiled, { collectsEvery }).exports
				);
			expect(again).toBe(make);
			const made = [1, 2, 3].map((i) => make(i));
			expect(churn()).toBe(199);
			expect(made.map((each) => each())).toEqual([2, 3, 4]);
		}
	}, 240000);

	it("holds the runtime's places to the table of intrinsics", () => {
		const {
			INTRINSICS
		} = require("../../../tooling/ironclad/dynamic/intrinsics");

		const directory = path.join(__dirname, "../../../tooling/ironclad/dynamic");
		for (const file of ["objects.js", "operators.js", "runtime.js"]) {
			const code = fs.readFileSync(path.join(directory, file), "utf8");
			for (const [, name, place] of code.matchAll(
				/^const ((?:HOOK|WORD|SYMBOL|KEY)_\w+|\w+_PROTOTYPE|ARRAY_VALUES|ARRAY_ITERATOR_NEXT|GLOBAL_\w+) = (\d+);$/gm
			)) {
				if (/^(?:IS|FAIL)_/.test(name)) continue;
				expect([file, name, INTRINSICS[name]]).toEqual([
					file,
					name,
					Number(place)
				]);
			}
		}
	});

	it("interprets every instruction and runtime call the assembler writes, by the same number", () => {
		const {
			OPERATIONS,
			RUNTIME_CALLS
		} = require("../../../tooling/ironclad/dynamic/bytecode");

		const code = fs.readFileSync(
			path.join(__dirname, "../../../tooling/ironclad/dynamic/interpreter.js"),
			"utf8"
		);
		const [, afterCalls] = code.split("function callRuntime(", 2);
		const [calls, instructions] = afterCalls.split("function interpret(", 2);
		/**
		 * @param {string} part a function's source
		 * @returns {[string, number][]} the name and number of each of its cases
		 */
		const casesOf = (part) =>
			[...part.matchAll(/^\t+case (\d+):(?: \{\n\s*| )\/\/ (\w+)$/gm)].map(
				([, number, name]) => [name, Number(number)]
			);
		expect(casesOf(calls)).toEqual(RUNTIME_CALLS.map((name, i) => [name, i]));
		expect(new Map(casesOf(instructions))).toEqual(
			new Map(Object.entries(OPERATIONS))
		);
	});

	itNative(
		"builds a native program that writes what Node.js does",
		async () => {
			const { buildProgram } = require("../../../tooling/ironclad/native");

			const directory = fs.mkdtempSync(
				path.join(os.tmpdir(), "ironclad-test-")
			);
			try {
				const code = [
					path.join(FIXTURES, "language.js"),
					path.join(FIXTURES, "../ironclad-native/show.js")
				]
					.map((file) => fs.readFileSync(file, "utf8"))
					.join("\n");
				const source = path.join(directory, "program.js");
				const output = path.join(directory, "program");
				fs.writeFileSync(source, code);
				// Not optimized: the C compiler takes most of the time.
				await buildProgram(source, output, { compiler, level: "-O0" });
				const native = childProcess.spawnSync(output, { encoding: "utf8" });
				const node = childProcess.spawnSync(process.execPath, [source], {
					encoding: "utf8"
				});
				expect(native.stdout).toBe(node.stdout);
				expect(node.stdout).toContain("é ✓");
				expect([native.status, node.status]).toEqual([1, 1]);
				expect(native.stderr).toBe("Uncaught RangeError: the end\n");
			} finally {
				fs.rmSync(directory, { recursive: true });
			}
		},
		120000
	);

	it("translates the strict mode's programs to C too", async () => {
		const { compile } = require("../../../tooling/ironclad/compile");
		const { translate } = require("../../../tooling/ironclad/native/wasm-to-c");

		const programs = path.join(FIXTURES, "../ironclad-programs");
		for (const name of ["gcd.js", "exceptions.js", "strings.js"]) {
			const file = path.join(programs, name);
			const { binary } = await compile(
				fs.readFileSync(file, "utf8"),
				file,
				file
			);
			const code = translate(binary);
			expect(code).toContain("module_start");
			if (compiler === undefined) continue;
			const { status, stderr } = childProcess.spawnSync(
				compiler,
				[
					"-fsyntax-only",
					"-x",
					"c",
					`-I${path.join(__dirname, "../../../tooling/ironclad/native")}`,
					"-"
				],
				{ input: code, encoding: "utf8" }
			);
			expect([name, status, stderr]).toEqual([name, 0, ""]);
		}
	}, 240000);
});
