"use strict";

const fs = require("fs");
const vm = require("vm");
const { pathToFileURL } = require("url");

/**
 * Executes a temporary phase under its actual goal without changing authored output.
 * @returns {Promise<void>} when the raw report has been printed
 */
async function main() {
	const [, , file, goal] = process.argv;
	if (file === undefined || (goal !== "script" && goal !== "module")) {
		throw new Error("Expected an owned file and source goal");
	}
	const code = fs.readFileSync(file, "utf8");
	/** @type {string[]} */
	const lines = [];
	const originalLog = console.log;
	/** @param {...unknown} values authored logged values @returns {void} */
	const logger = (...values) => {
		lines.push(values.map(String).join(" "));
	};
	/** @type {{ constructor: string, name: string, message: string, value: string } | null} */
	let threw = null;
	/** @type {string[] | null} */
	let namespace = null;
	try {
		if (goal === "module") {
			fs.writeFileSync(
				file,
				`${code}\nexport {};\nif ((function () { return this; })() !== void 0) throw "Module is not strict";\n`
			);
			console.log = logger;
			try {
				namespace = Object.keys(await import(pathToFileURL(file).href));
			} finally {
				fs.writeFileSync(file, code);
				console.log = originalLog;
			}
		} else {
			new vm.Script(code).runInNewContext(
				{ console: { log: logger }, bad: 0 },
				{ timeout: 1000 }
			);
		}
	} catch (caught) {
		const error = /** @type {Error} */ (caught);
		threw = {
			constructor: error.constructor.name,
			name: error.name,
			message: error.message,
			value: String(caught)
		};
	}
	originalLog(JSON.stringify({ lines, threw, namespace }));
}

main().catch((error) => {
	console.error(error);
	process.exitCode = 1;
});
