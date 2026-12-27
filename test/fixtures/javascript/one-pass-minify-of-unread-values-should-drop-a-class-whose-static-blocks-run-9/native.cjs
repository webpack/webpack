"use strict";
const fs = require("fs");
const vm = require("vm");
const { pathToFileURL } = require("url");
/** @returns {Promise<void>} when the written native control completes */
async function main() {
	const [, , file, goal] = process.argv;
	/** @type {string[]} */
	const lines = [];
	/** @type {{name: string} | null} */
	let error = null;
	/** @type {string[] | null} */
	let namespace = null;
	/** @type {boolean | null} */
	let strictProbe = goal === "script" ? null : false;
	const probe = { strict: false };
	const capture = {
		/** @param {...unknown} values authored console values @returns {void} */
		log(...values) {
			lines.push(values.map(String).join(" "));
		}
	};
	const code = fs.readFileSync(file, "utf8");
	try {
		if (goal === "module") {
			Object.assign(globalThis, { console: capture, __staticClassGoal: probe });
			fs.writeFileSync(
				file,
				'globalThis.__staticClassGoal.strict=(function(){return this})()===void 0;if(!globalThis.__staticClassGoal.strict)throw "Not Module";\n' +
					code +
					"\nexport {};"
			);
			try {
				namespace = Object.keys(await import(pathToFileURL(file).href));
			} finally {
				strictProbe = probe.strict;
				fs.writeFileSync(file, code);
			}
		} else {
			new vm.Script(code).runInNewContext(
				{ console: capture },
				{ timeout: 1000 }
			);
		}
	} catch (caught) {
		const native = /** @type {{name?: unknown} | null | undefined} */ (caught);
		// Uncaught engine errors compare by kind. Authored console messages stay exact.
		error = {
			name:
				native && typeof native.name === "string" ? native.name : typeof caught
		};
	}
	process.stdout.write(
		JSON.stringify({ lines, error, goal, namespace, strictProbe }) + "\n"
	);
}
main().catch((error) => {
	process.stderr.write(error.stack);
	process.exitCode = 1;
});
