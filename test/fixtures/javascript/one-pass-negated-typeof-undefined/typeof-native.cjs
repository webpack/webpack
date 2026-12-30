"use strict";
const fs = require("fs");
const vm = require("vm");
const { createHash } = require("crypto");
const { pathToFileURL } = require("url");

/** @returns {Promise<void>} complete observations under the actual requested goal */
async function main() {
	const [, , file, goal] = process.argv;
	if (goal !== "script" && goal !== "module")
		throw new Error("Expected an actual JavaScript goal");
	const source = fs.readFileSync(file, "utf8");
	/** @type {string[]} */
	const lines = [];
	/** @type {string[][]} */
	const calls = [];
	const probe = { strict: false, arguments: false };
	const capture = {
		// types-coverage-ignore unknown: Native logs can receive any JavaScript value.
		/** @param {unknown[]} values the actual values logged */
		log(...values) {
			const rendered = values.map(String);
			calls.push(rendered);
			lines.push(rendered.join(" "));
		}
	};
	// types-coverage-ignore unknown: Authored effects can receive any JavaScript value.
	/** @param {unknown[]} values the authored effect values */
	const record = (...values) => capture.log("effect", ...values);
	let typeError = TypeError;
	/** @type {string[] | null} */
	let namespace = null;
	/** @type {{ constructor: string, name: string, message: string, intrinsicTypeError: boolean } | null} */
	let threw = null;
	try {
		if (goal === "module") {
			if (typeof global.globalThis === "undefined") global.globalThis = global;
			Object.assign(globalThis, {
				console: capture,
				record,
				unknown: 3,
				__missingTypeofGoalProbe: probe
			});
			const executed =
				'globalThis.__missingTypeofGoalProbe.strict=(function(){return this})()===void 0;globalThis.__missingTypeofGoalProbe.arguments=(function(a){a=2;return arguments[0]})(1)===1;if(!globalThis.__missingTypeofGoalProbe.strict||!globalThis.__missingTypeofGoalProbe.arguments)throw Error("Not true Module");\n' +
				source +
				"\nexport {};\n";
			fs.writeFileSync(file, executed);
			namespace = Object.keys(await import(pathToFileURL(file).href));
		} else {
			const context = vm.createContext({
				console: capture,
				record,
				unknown: 3,
				__missingTypeofGoalProbe: probe
			});
			new vm.Script("this.globalThis=this;").runInContext(context);
			typeError = new vm.Script("TypeError").runInContext(context);
			new vm.Script(
				"__missingTypeofGoalProbe.strict=(function(){return this})()===void 0;__missingTypeofGoalProbe.arguments=(function(a){a=2;return arguments[0]})(1)===1;"
			).runInContext(context);
			new vm.Script(source).runInContext(context, { timeout: 1000 });
		}
	} catch (error) {
		const caught = /** @type {Error} */ (error);
		threw = {
			constructor: caught.constructor.name,
			name: caught.name,
			message: caught.message,
			intrinsicTypeError: caught.constructor === typeError
		};
	} finally {
		fs.writeFileSync(file, source);
	}
	process.stdout.write(
		JSON.stringify({
			inputHash: createHash("sha256").update(source).digest("hex"),
			observation: { lines, calls, threw, goal, namespace, probe }
		}) + "\n"
	);
}
main().catch((error) => {
	process.stderr.write(/** @type {Error} */ (error).stack + "\n");
	process.exitCode = 1;
});
