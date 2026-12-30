/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Builds a native program from JavaScript, by way of WebAssembly and C:
 * `node tooling/ironclad/native program.js -o program`. `CC` names the C
 * compiler, `clang` by default; one for another machine builds for that one.
 */

const childProcess = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { compileDynamic } = require("../dynamic");
const { programUnits } = require("../dynamic/program");
const { translate } = require("./wasm-to-c");

/**
 * @typedef {object} NativeOptions
 * @property {string=} compiler the C compiler and its arguments, separated by spaces
 * @property {string=} level how much it optimizes, `-O2` by default
 */

// A double's rounding must not depend on the machine, as fusing a
// multiplication into an addition does.
const FLAGS = ["-std=gnu11", "-ffp-contract=off", "-fno-strict-aliasing"];

/**
 * Compiles C files into a program.
 * @param {string[]} files the files
 * @param {string} output the program
 * @param {NativeOptions=} options how
 * @returns {void}
 */
const runCompiler = (
	files,
	output,
	{ compiler = process.env.CC || "clang", level = "-O2" } = {}
) => {
	const [command, ...args] = compiler.split(" ");
	const { status, error, stderr } = childProcess.spawnSync(
		command,
		[...args, level, ...FLAGS, `-I${__dirname}`, ...files, "-o", output, "-lm"],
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
 * @returns {void}
 */
const buildNative = (binary, sources, output, options) => {
	const directory = fs.mkdtempSync(path.join(os.tmpdir(), "ironclad-"));
	try {
		const file = path.join(directory, "module.c");
		fs.writeFileSync(file, translate(binary));
		runCompiler(
			[file, path.join(__dirname, "host.c"), ...sources],
			output,
			options
		);
	} finally {
		fs.rmSync(directory, { recursive: true });
	}
};

/**
 * Builds a program of plain JavaScript.
 * @param {string} file its first file's absolute path
 * @param {string} output the program
 * @param {NativeOptions=} options how
 * @returns {Promise<void>} once it is built
 */
const buildProgram = async (file, output, options) => {
	const { binary } = await compileDynamic(await programUnits(file));
	buildNative(
		binary,
		["main.c", "zones.c"].map((name) => path.join(__dirname, name)),
		output,
		options
	);
};

module.exports = { buildNative, buildProgram };

if (require.main === module) {
	const args = process.argv.slice(2);
	const at = args.indexOf("-o");
	const output = at === -1 ? undefined : args.splice(at, 2)[1];
	const [file] = args;
	if (file === undefined || output === undefined) {
		console.error("usage: node tooling/ironclad/native program.js -o program");
		process.exitCode = 1;
	} else {
		buildProgram(path.resolve(file), path.resolve(output)).catch((err) => {
			console.error(err.message);
			process.exitCode = 1;
		});
	}
}
