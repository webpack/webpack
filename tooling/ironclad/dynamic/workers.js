/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Runs the tests of a suite in processes of their own, as one that never ends
 * must be killed, and prints how many pass in each directory. `JOBS` says how
 * many at a time, one for each processor when it is not set.
 */

const childProcess = require("child_process");
const fs = require("fs");
const os = require("os");
const { loadLibrary, useLibrary } = require("./index");

/** @import { Library } from "./index.js" */

const CRASHED = "crashed or never ended";
// Frames of code that is not optimized take more of the engine's stack than the
// dynamic mode's own limit allows for, which must be reached first.
const STACK = process.platform === "win32" ? [] : ["--stack-size=3900"];

/**
 * @param {string} script the file whose `serve` runs them
 * @param {string[]} tests the tests
 * @param {number} timeout how many milliseconds one may take
 * @param {string[][]} needed the parts of the library each of them may be linked with
 * @returns {Promise<Map<string, string>>} what became of each, `""` for one that passes
 */
const runAll = async (script, tests, timeout, needed) => {
	/** @type {[Library, string[]][]} */
	const libraries = [];
	for (const parts of needed) {
		libraries.push([await loadLibrary(parts), parts]);
	}
	/** @type {Map<string, string>} */
	const results = new Map();
	let next = 0;
	const work = () =>
		/** @type {Promise<void>} */ (
			new Promise((resolve) => {
				/** @type {string | null} */
				let current = null;
				/** @type {NodeJS.Timeout | undefined} */
				let timer;
				// What a test that takes the process with it comes to.
				let crash = CRASHED;
				const child = childProcess.fork(script, ["--worker"], {
					execArgv: [...process.execArgv, ...STACK],
					serialization: "advanced",
					stdio: ["ignore", "ignore", "ignore", "ipc"]
				});
				child.send(libraries);
				const give = () => {
					clearTimeout(timer);
					if (next === tests.length) {
						current = null;
						child.disconnect();
						return;
					}
					current = tests[next++];
					crash = CRASHED;
					timer = setTimeout(() => child.kill("SIGKILL"), timeout);
					child.send(current);
				};
				child.on(
					"message",
					(/** @type {string | { crash: string }} */ result) => {
						if (typeof result !== "string") {
							({ crash } = result);
							return;
						}
						if (current !== null) results.set(current, result);
						give();
					}
				);
				child.on("exit", () => {
					clearTimeout(timer);
					if (current === null) {
						resolve();
						return;
					}
					results.set(current, crash);
					work().then(resolve);
				});
				give();
			})
		);
	await Promise.all(
		Array.from(
			{
				length: Math.min(
					Number(process.env.JOBS) || os.availableParallelism(),
					tests.length
				)
			},
			work
		)
	);
	return results;
};

/**
 * Says what the test being run came to should it end the process.
 * @param {string=} crash it, what `runAll` says by itself when left out
 * @returns {void}
 */
const expectCrash = (crash = CRASHED) => {
	/** @type {NonNullable<typeof process.send>} */ (process.send)({ crash });
};

/**
 * Answers `runAll` in a process it started.
 * @param {(test: string) => Promise<string>} runTest runs one, `""` when it passes, else why not
 * @returns {void}
 */
const serve = (runTest) => {
	const send = (/** @type {string} */ result) => {
		/** @type {NonNullable<typeof process.send>} */ (process.send)(result);
	};
	process.on(
		"message",
		(/** @type {string | [Library, string[]][]} */ test) => {
			if (typeof test !== "string") {
				for (const [library, parts] of test) useLibrary(library, parts);
				return;
			}
			runTest(test).then(send, (err) => send(`runner: ${err}`));
		}
	);
};

/**
 * Prints the pass rates, keeps the results and lists what changed.
 * @param {string[]} tests the tests, in order
 * @param {Map<string, string>} results what became of each
 * @param {{ out?: string, base?: string }} files where the results go, and earlier ones to compare them with
 * @returns {void}
 */
const summarize = (tests, results, { out, base }) => {
	/** @type {Map<string, { passed: number, count: number }>} */
	const totals = new Map();
	for (const test of tests) {
		const passes = results.get(test) === "";
		const parts = test.split(/[\\/]/);
		for (const name of new Set([
			"all",
			parts[0],
			parts.slice(0, 2).join("/")
		])) {
			const total = totals.get(name) || { passed: 0, count: 0 };
			total.count++;
			if (passes) total.passed++;
			totals.set(name, total);
		}
	}
	for (const [name, { passed, count }] of [...totals].sort(([a], [b]) =>
		a < b ? -1 : 1
	)) {
		// A test at the top is a line of its own only when it fails.
		if (count === 1 && passed === 1 && name.endsWith("js")) continue;
		console.log(
			`${name.padEnd(44)} ${String(passed).padStart(6)} / ${String(count).padStart(6)}  ${((passed / count) * 100).toFixed(1)}%`
		);
	}
	if (out !== undefined) {
		const sorted = Object.fromEntries(
			tests.map((test) => [test, results.get(test)])
		);
		fs.writeFileSync(out, JSON.stringify(sorted, undefined, "\t"));
	}
	if (base === undefined) return;
	/** @type {Record<string, string>} */
	const before = JSON.parse(fs.readFileSync(base, "utf8"));
	for (const test of tests) {
		const was = before[test];
		const is = results.get(test);
		if (was !== undefined && (was === "") !== (is === "")) {
			console.log(`${is === "" ? "fixed " : "BROKEN"} ${test} ${is}`);
		}
	}
};

module.exports.expectCrash = expectCrash;
module.exports.runAll = runAll;
module.exports.serve = serve;
module.exports.summarize = summarize;
