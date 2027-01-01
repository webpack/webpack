/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait

	Runs each workload of `test/helpers/leakWorkload.js` several times over with
	every allocation in `lib/` counted, and fails where one leaves more behind
	after each run.

	  node --expose-gc tooling/ironclad/check-leaks.js [workload…]
*/

"use strict";

const { spawn } = require("child_process");
const os = require("os");
const path = require("path");

const ROOT = path.resolve(__dirname, "..", "..");
// The slowest first, so none is left to run alone.
const WORKLOADS = [
	"javascript",
	"css",
	"html",
	"build",
	"rebuild",
	"xml",
	"markdown"
];

/**
 * @param {string} workload which one
 * @returns {Promise<{ code: number, output: string }>} how its process exited, and what it printed
 */
const check = (workload) =>
	new Promise((resolve, reject) => {
		const child = spawn(
			process.execPath,
			[
				"--expose-gc",
				"--max-old-space-size=4096",
				path.join(__dirname, "instrument.js"),
				"--run",
				path.join(ROOT, "test", "helpers", "leakWorkload.js"),
				"--include",
				path.join(ROOT, "lib"),
				"--leaks"
			],
			{
				cwd: ROOT,
				env: { ...process.env, LEAK_WORKLOAD: workload },
				stdio: ["ignore", "pipe", "pipe"]
			}
		);
		let output = "";
		/**
		 * @param {Buffer} chunk what the process wrote
		 */
		const keep = (chunk) => {
			output += chunk.toString();
		};
		child.stdout.on("data", keep);
		child.stderr.on("data", keep);
		child.on("error", reject);
		child.on("close", (code) => {
			resolve({ code: code === null ? 1 : code, output });
		});
	});

/**
 * @returns {Promise<void>} resolves once every workload ran
 */
const main = async () => {
	const asked = process.argv.slice(2);
	for (const workload of asked) {
		if (WORKLOADS.includes(workload)) continue;
		throw new Error(
			`There is no "${workload}" workload, only ${WORKLOADS.join(", ")}`
		);
	}
	const queue = asked.length > 0 ? asked : [...WORKLOADS];
	/**
	 * @returns {Promise<void>} resolves once the queue is empty
	 */
	const work = async () => {
		for (
			let workload = queue.shift();
			workload !== undefined;
			workload = queue.shift()
		) {
			const start = Date.now();
			const { code, output } = await check(workload);
			const seconds = Math.round((Date.now() - start) / 1000);
			process.stdout.write(
				`${code === 0 ? "no leak" : "failed"}: ${workload} (${seconds} s)\n`
			);
			if (code === 0) continue;
			process.exitCode = 1;
			process.stdout.write(`${output}\n`);
		}
	};
	await Promise.all(Array.from({ length: os.cpus().length }, work));
};

main().catch((err) => {
	process.stderr.write(`${err.stack}\n`);
	process.exitCode = 1;
});
