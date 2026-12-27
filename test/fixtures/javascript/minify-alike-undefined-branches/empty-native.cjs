"use strict";

const fs = require("fs");
const vm = require("vm");
const { pathToFileURL } = require("url");

/**
 * Executes the written private-Program controls with exact native transcripts.
 * @returns {Promise<void>} when execution finishes
 */
async function main() {
	const [, , file, goal] = process.argv;
	/** @type {string[]} */
	const lines = [];
	/** @type {{name: string, message: string} | null} */
	let error = null;
	/** @type {string[] | null} */
	let namespace = null;
	let strictProbe = goal === "script" ? null : false;
	const capture = {
		/** @param {...(string | number | boolean | null | undefined | {toString(): string})} values console values */
		log(...values) {
			lines.push(values.map(String).join(" "));
		}
	};
	const context = {
		console: capture,
		noncallable: 0,
		contextValue: 1,
		diagnostic: {
			message: "fixed diagnostic",
			stack: "fixed stack",
			name: "AuthoredError"
		},
		pick: "message",
		scriptText: "typeof complete",
		/**
		 * Exercises a function value handed to an external consumer.
		 * @param {(value: number) => number} value the callback
		 * @returns {(value: number) => number} the same callback
		 */
		unknown(value) {
			capture.log("unknown", value(2));
			return value;
		}
	};
	try {
		const code = fs.readFileSync(file, "utf8");
		if (goal === "module") {
			Object.assign(globalThis, context);
			fs.writeFileSync(
				file,
				`if ((function(){return this;})() !== void 0) throw new Error("Not Module");\n${code}\nexport {};`
			);
			try {
				namespace = Object.keys(await import(pathToFileURL(file).href));
				strictProbe = true;
			} finally {
				fs.writeFileSync(file, code);
			}
		} else {
			new vm.Script(code).runInNewContext(context, { timeout: 1000 });
		}
	} catch (caught) {
		const native = /** @type {Error} */ (caught);
		error = { name: native.name, message: native.message };
		if (goal === "module" && !native.message.includes("Not Module"))
			strictProbe = true;
	}
	process.stdout.write(
		JSON.stringify({ lines, error, namespace, goal, strictProbe }) + "\n"
	);
}

main().catch((error) => {
	process.stderr.write(error.stack);
	process.exitCode = 1;
});
