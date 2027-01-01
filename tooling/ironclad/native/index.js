/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Builds a native program from JavaScript, by way of WebAssembly and C:
 * `node tooling/ironclad/native program.js -o program`. `CC` names the C
 * compiler, `clang` by default; one for another machine builds for that one.
 * With `-g` the program and a debugger name the lines of the JavaScript.
 */

// cspell:ignore DHAS pthread

const childProcess = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { compileDynamic } = require("../dynamic");
const { programUnits } = require("../dynamic/program");
const { translateFiles } = require("./wasm-to-c");
const { zoneNames } = require("./zone-names");

/**
 * @typedef {object} NativeOptions
 * @property {string=} compiler the C compiler and its arguments, separated by spaces
 * @property {string=} level how much it optimizes, `-O2` by default
 * @property {boolean=} isDebugged whether the program names the lines of its source where it stops, and to a debugger; false by default
 */

// A double's rounding must not depend on the machine, as fusing a
// multiplication into an addition does.
const FLAGS = ["-std=gnu11", "-ffp-contract=off", "-fno-strict-aliasing"];

// What `main.c` calls of the program, and what `calls.c` does.
const EXPORTS = [
	"describe",
	"runJobs",
	"runTimers",
	"startLibrary",
	"startProgram",
	"textOf"
];
const CALLS_EXPORTS = [
	"classOf",
	"fromText",
	"get",
	"ironclad.stringNew",
	"protect",
	"toKey",
	"unprotect"
];
const EVENTS_FILES = [
	"constants.c",
	"events.c",
	"facts.c",
	"json.c",
	"processes.c",
	"sockets.c",
	"system.c",
	"watchers.c"
];

/**
 * @typedef {object} Sources
 * @property {string[]} files the C files that run a module, of this directory
 * @property {string[]} flags what they are compiled with
 * @property {string[]} exports what they call of the module
 * @property {Record<string, string>} made others, by their names, that are written for it
 */

/**
 * Finds what a program of the dynamic mode is linked with: one that asks the
 * system for nothing has none of what does.
 * @param {Uint8Array} binary its module
 * @returns {Sources} the files and how they are compiled
 */
const sourcesOf = (binary) => {
	const names = new Set(
		WebAssembly.Module.imports(
			new WebAssembly.Module(/** @type {Uint8Array<ArrayBuffer>} */ (binary))
		).map(({ name }) => name)
	);
	/** @type {Sources} */
	const sources = { files: ["main.c"], flags: [], exports: EXPORTS, made: {} };
	const add = (/** @type {Partial<Sources>} */ more) => {
		for (const key of /** @type {("files" | "flags" | "exports")[]} */ ([
			"files",
			"flags",
			"exports"
		])) {
			sources[key] = [...sources[key], ...(more[key] || [])];
		}
	};
	if (names.has("trace")) {
		add({
			files: ["calls.c"],
			flags: ["-DHAS_CALLS"],
			exports: CALLS_EXPORTS
		});
	}
	if (names.has("ask") || names.has("give")) {
		add({ files: EVENTS_FILES, flags: ["-DHAS_EVENTS", "-pthread"] });
	}
	if (["zoneData", "zoneOffset", "zoneUnit"].some((name) => names.has(name))) {
		add({ files: ["zones.c"] });
		sources.made["zone-names.c"] = [
			"extern const char zone_names[];",
			`const char zone_names[] = ${JSON.stringify(
				names.has("zoneUnit") ? zoneNames() : ""
			)};\n`
		].join("\n");
	}
	return sources;
};

/**
 * Compiles C files into a program.
 * @param {string[]} files the files
 * @param {string[]} flags what they are compiled with
 * @param {string} output the program
 * @param {NativeOptions=} options how
 * @returns {void}
 */
const runCompiler = (
	files,
	flags,
	output,
	{
		compiler = process.env.CC || "clang",
		level = "-O2",
		isDebugged = false
	} = {}
) => {
	const [command, ...args] = compiler.split(" ");
	const { status, error, stderr } = childProcess.spawnSync(
		command,
		[
			...args,
			level,
			...(isDebugged ? ["-g"] : []),
			...FLAGS,
			...flags,
			`-I${__dirname}`,
			...files,
			"-o",
			output,
			"-lm"
		],
		{ encoding: "utf8" }
	);
	if (error) throw error;
	if (status !== 0) throw new Error(`${command} failed:\n${stderr}`);
};

/**
 * @param {Uint8Array} binary a WebAssembly module
 * @param {string[]} sources the C files that run it
 * @param {string} output the program
 * @param {NativeOptions=} options how
 * @param {Partial<Sources>=} more what else it needs
 * @returns {void}
 */
const buildNative = (
	binary,
	sources,
	output,
	options = {},
	{ flags = [], exports, made = {} } = {}
) => {
	const directory = fs.mkdtempSync(path.join(os.tmpdir(), "ironclad-"));
	const write = (/** @type {string} */ name, /** @type {string} */ code) => {
		const file = path.join(directory, name);
		fs.writeFileSync(file, code);
		return file;
	};
	try {
		runCompiler(
			[
				...translateFiles(binary, {
					exports,
					hasLines: options.isDebugged
				}).map((code, i) =>
					write(i === 0 ? "module.c" : `module-${i}.c`, code)
				),
				...Object.entries(made).map(([name, code]) => write(name, code)),
				path.join(__dirname, "host.c"),
				...sources
			],
			flags,
			output,
			options
		);
	} finally {
		fs.rmSync(directory, { recursive: true });
	}
};

/**
 * Builds a program, each part of it as its types say.
 * @param {string} file its first file's absolute path
 * @param {string} output the program
 * @param {NativeOptions=} options how
 * @returns {Promise<void>} once it is built
 */
const buildProgram = async (file, output, options = {}) => {
	const { binary } = await compileDynamic(
		await programUnits(file, "automatic"),
		{
			tellsCalls: options.isDebugged
		}
	);
	const sources = sourcesOf(binary);
	buildNative(
		binary,
		sources.files.map((name) => path.join(__dirname, name)),
		output,
		options,
		sources
	);
};

module.exports = { buildNative, buildProgram };

if (require.main === module) {
	const args = process.argv.slice(2);
	const debugged = args.indexOf("-g");
	if (debugged !== -1) args.splice(debugged, 1);
	const at = args.indexOf("-o");
	const output = at === -1 ? undefined : args.splice(at, 2)[1];
	const [file] = args;
	if (file === undefined || output === undefined) {
		console.error(
			"usage: node tooling/ironclad/native program.js [-g] -o program"
		);
		process.exitCode = 1;
	} else {
		buildProgram(path.resolve(file), path.resolve(output), {
			isDebugged: debugged !== -1
		}).catch((err) => {
			console.error(err.message);
			process.exitCode = 1;
		});
	}
}
