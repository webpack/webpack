"use strict";
const fs = require("fs");
const vm = require("vm");
const { pathToFileURL } = require("url");
const [file, goal] = process.argv.slice(2);
const code = fs.readFileSync(file, "utf8");
/** @type {string[]} */
const lines = [];
const originalLog = console.log;
/** @param {...(string | number | bigint | boolean | null | undefined | Error)} values the written values @returns {number} the recorded line count */
const log = (...values) => lines.push(values.map(String).join(" "));
/** @returns {Promise<void>} when the owned input completes */
async function main() {
	/** @type {{ constructor: string, name: string, message: string, value: string } | null} */
	let threw = null;
	/** @type {string[] | null} */
	let namespace = null;
	/** @type {{ strict: boolean | null, unmappedArguments: boolean | null, completed: boolean }} */
	const probe = { strict: null, unmappedArguments: null, completed: false };
	try {
		if (goal === "module") {
			console.log = log;
			/** @type {typeof globalThis & { __templateGoalProbe: typeof probe }} */ (
				globalThis
			).__templateGoalProbe = probe;
			fs.writeFileSync(
				file,
				code +
					"\nexport {};\nglobalThis.__templateGoalProbe.strict=(function(){return this})()===void 0;globalThis.__templateGoalProbe.unmappedArguments=(function(a){a=2;return arguments[0]})(1)===1;globalThis.__templateGoalProbe.completed=true;\n"
			);
			try {
				namespace = Object.keys(
					/** @type {Record<string, unknown>} */ (
						await import(pathToFileURL(file).href)
					)
				);
				if (!probe.strict || !probe.unmappedArguments)
					throw Error("Module goal probe failed");
			} finally {
				fs.writeFileSync(file, code);
				console.log = originalLog;
			}
		} else {
			new vm.Script(
				code +
					"\n__templateGoalProbe.strict=(function(){return this})()===void 0;__templateGoalProbe.unmappedArguments=(function(a){a=2;return arguments[0]})(1)===1;__templateGoalProbe.completed=true;\n"
			).runInNewContext(
				{ console: { log }, __templateGoalProbe: probe },
				{ timeout: 1000 }
			);
		}
	} catch (error) {
		const problem = /** @type {Error} */ (error);
		threw = {
			constructor: problem.constructor.name,
			name: problem.name,
			message: problem.message,
			value: String(error)
		};
	}
	originalLog(JSON.stringify({ lines, threw, namespace, probe }));
}
main().catch((error) => {
	console.log = originalLog;
	throw error;
});
