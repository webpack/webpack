"use strict";
const fs = require("fs");
const vm = require("vm");
const { pathToFileURL } = require("url");
const define = Object.defineProperty;
const stringOf = String;
const stringify = JSON.stringify;
const ownKeys = Object.keys;
/**
 * Runs a written join control while preserving prototype-mutation output.
 * @returns {Promise<void>} when the native program completes
 */
async function main() {
	const [, , file, goal] = process.argv;
	/** @type {string[]} */
	const lines = [];
	Object.setPrototypeOf(lines, null);
	const probe = { strict: false };
	/** @type {{ name: string, message: string } | null} */
	let error = null;
	/** @type {string[] | null} */
	let namespace = null;
	const capture = {
		/** @param {...unknown} values authored console values @returns {void} */
		log(...values) {
			let line = "";
			for (let i = 0; i < values.length; i++) {
				if (i !== 0) line += " ";
				line += stringOf(values[i]);
			}
			// Tested joins and inherited index accessors cannot affect capture.
			define(lines, lines.length, {
				value: line,
				writable: true,
				enumerable: true,
				configurable: true
			});
		}
	};
	const context = { console: capture, contextValue: 1, noncallable: 0, b: 3 };
	const code = fs.readFileSync(file, "utf8");
	try {
		if (goal === "module") {
			Object.assign(globalThis, context, { __literalJoinGoal: probe });
			fs.writeFileSync(
				file,
				'globalThis.__literalJoinGoal.strict=(function(){return this})()===void 0;if(!globalThis.__literalJoinGoal.strict)throw "Not Module";\n' +
					code +
					"\nexport {};"
			);
			try {
				namespace = ownKeys(await import(pathToFileURL(file).href));
			} finally {
				fs.writeFileSync(file, code);
			}
		} else {
			new vm.Script(code).runInNewContext(context, { timeout: 1000 });
		}
	} catch (caught) {
		const native =
			/** @type {{ name?: unknown, message?: unknown } | null | undefined} */ (
				caught
			);
		error = {
			name:
				native && typeof native.name === "string" ? native.name : typeof caught,
			message:
				native && typeof native.message === "string"
					? native.message
					: stringOf(caught)
		};
	}
	process.stdout.write(
		stringify({
			lines,
			error,
			goal,
			namespace,
			strictProbe: goal === "module" ? probe.strict : null
		}) + "\n"
	);
}
main().catch((error) => {
	process.stderr.write(error.stack);
	process.exitCode = 1;
});
