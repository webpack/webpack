/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Checks files against ironclad's subset, several at once, and only those that
 * changed or reach what did: `node tooling/ironclad/lint.js <file or directory>…`,
 * with `--root <dir>` for what they may require, `lib` by default, and
 * `--no-cache` to check every one.
 */

const fs = require("fs");
const os = require("os");
const path = require("path");
const {
	Worker,
	isMainThread,
	parentPort,
	workerData
} = require("worker_threads");
const FileCache = require("./cache");
const { keepFiles } = require("./externals");
const { checkSubset } = require("./typecheck");

/** @typedef {ReturnType<typeof checkSubset>} Problems */
/** @typedef {{ root: string, isCached: boolean }} Settings */

// Fewer than this are checked sooner than a thread starts.
const FILES_ALONE = 4;
// Each thread reads the whole program.
const THREADS_LIMIT = 8;

/**
 * @param {string} at a file or a directory
 * @returns {string[]} the JavaScript files there, at any depth
 */
const filesIn = (at) => {
	if (!fs.statSync(at).isDirectory()) return [at];
	return fs
		.readdirSync(at, { withFileTypes: true })
		.filter(({ name }) => name !== "node_modules" && !name.startsWith("."))
		.flatMap((entry) => {
			const name = path.join(at, entry.name);
			if (entry.isDirectory()) return filesIn(name);
			return name.endsWith(".js") ? name : [];
		});
};

/**
 * @param {Settings} settings how to check
 * @returns {{ cache: FileCache<Problems>, check: (filename: string) => Problems }} what was found before, and what checks a file
 */
const checker = ({ root, isCached }) => {
	keepFiles();
	/** @type {FileCache<Problems>} */
	const cache = new FileCache(root, "lint", isCached ? undefined : null);
	return {
		cache,
		check: (filename) => {
			const source = fs.readFileSync(filename, "utf8");
			return cache.get(filename, source, () => checkSubset(source, filename));
		}
	};
};

/**
 * @param {string[]} files what to check
 * @param {Settings} settings how
 * @returns {Promise<Map<string, Problems>>} what was found in each
 */
const checkInThreads = async (files, settings) => {
	/** @type {Map<string, Problems>} */
	const found = new Map();
	// The largest first, so none is left to run alone.
	const queue = files
		.map((name) => ({ name, size: fs.statSync(name).size }))
		.sort((a, b) => a.size - b.size)
		.map(({ name }) => name);
	const count = Math.min(os.cpus().length, THREADS_LIMIT, files.length);
	await Promise.all(
		Array.from(
			{ length: count },
			() =>
				new Promise((resolve, reject) => {
					const worker = new Worker(__filename, { workerData: settings });
					const next = () => worker.postMessage(queue.pop());
					worker.on("message", (/** @type {[string, Problems]} */ message) => {
						found.set(...message);
						next();
					});
					worker.on("error", reject);
					worker.on("exit", resolve);
					next();
				})
		)
	);
	return found;
};

/**
 * @param {string[]} files the files to check, by their absolute paths
 * @param {Settings} settings how
 * @returns {Promise<Map<string, Problems>>} what was found in each, in the order given
 */
const lint = async (files, settings) => {
	const { cache, check } = checker(settings);
	/** @type {Map<string, Problems>} */
	const found = new Map();
	/** @type {string[]} */
	const changed = [];
	for (const filename of files) {
		const known = cache.read(filename, fs.readFileSync(filename, "utf8"));
		if (known === undefined) changed.push(filename);
		else found.set(filename, known);
	}
	if (changed.length < FILES_ALONE) {
		for (const filename of changed) found.set(filename, check(filename));
	} else {
		for (const [filename, problems] of await checkInThreads(
			changed,
			settings
		)) {
			found.set(filename, problems);
		}
	}
	return new Map(
		files.map((name) => [name, /** @type {Problems} */ (found.get(name))])
	);
};

/**
 * @param {string[]} args the command line
 * @returns {Promise<void>} once what was found is printed
 */
const main = async (args) => {
	const at = args.indexOf("--root");
	const root = path.resolve(
		at === -1 ? path.join(__dirname, "../../lib") : args.splice(at, 2)[1]
	);
	const isCached = !args.includes("--no-cache");
	const files = args
		.filter((argument) => !argument.startsWith("--"))
		.flatMap((name) => filesIn(path.resolve(name)));
	if (files.length === 0) {
		throw new Error(
			"usage: node lint.js <file or directory>… [--root <dir>] [--no-cache]"
		);
	}
	let count = 0;
	/** @type {string[]} */
	const lines = [];
	for (const [filename, problems] of await lint(files, { root, isCached })) {
		if (problems.length === 0) continue;
		count += problems.length;
		lines.push(
			path.relative(process.cwd(), filename),
			...problems.map(
				({ line, column, rule, message }) =>
					`  ${line}:${column}  error  ${message}  ${rule}`
			),
			""
		);
	}
	lines.push(
		count === 0
			? "no problems"
			: `✖ ${count} problem${count === 1 ? "" : "s"} in ${files.length} file${files.length === 1 ? "" : "s"}`
	);
	process.stdout.write(`${lines.join("\n")}\n`);
	if (count > 0) process.exitCode = 1;
};

if (!isMainThread && parentPort !== null) {
	const port = parentPort;
	const { check } = checker(/** @type {Settings} */ (workerData));
	port.on("message", (/** @type {string | undefined} */ filename) => {
		if (filename === undefined) port.close();
		else port.postMessage([filename, check(filename)]);
	});
} else if (require.main === module) {
	main(process.argv.slice(2)).catch((err) => {
		process.stderr.write(`${err.stack}\n`);
		process.exitCode = 2;
	});
}

module.exports = { lint };
