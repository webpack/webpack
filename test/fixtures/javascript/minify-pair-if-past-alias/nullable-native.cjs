"use strict";

const fs = require("fs");
const vm = require("vm");
const { createHash } = require("crypto");
const { pathToFileURL } = require("url");

(async () => {
	const [, , file, goal] = process.argv;
	const source = fs.readFileSync(file, "utf8");
	/** @type {string[][]} */
	const calls = [];
	/** @type {string[]} */
	const lines = [];
	const probe = { strict: false, arguments: false };
	const capture = {
		/** @template T @param {T[]} values the actual values printed */
		log(...values) {
			const rendered = values.map(String);
			calls.push(rendered);
			lines.push(rendered.join(" "));
		}
	};
	/** @template T @param {T[]} values the effects, in their actual order */
	const record = (...values) => capture.log(...["effect", ...values]);
	/** @type {string[] | null} */
	let namespace = null;
	/** @type {{ name: string, message: string } | null} */
	let threw = null;
	try {
		if (goal === "module") {
			if (typeof global.globalThis === "undefined") global.globalThis = global;
			Object.assign(global, {
				console: capture,
				record,
				__numericMethodGoal: probe
			});
			// The explicit export also forces Bun to execute the file as ESM.
			fs.writeFileSync(
				file,
				"global.__numericMethodGoal.strict=(function(){return this})()===void 0;" +
					"global.__numericMethodGoal.arguments=(function(a){a=2;return arguments[0]})(1)===1;\n" +
					source +
					"\nexport {};"
			);
			const imported = await import(pathToFileURL(file).href);
			namespace = Object.keys(imported);
		} else if (goal === "script") {
			const context = vm.createContext({ console: capture, record });
			vm.runInContext("this.globalThis = this", context);
			new vm.Script(source).runInContext(context, { timeout: 1000 });
		} else {
			throw new Error("Unknown numeric method execution goal");
		}
	} catch (error) {
		threw = {
			name: /** @type {Error} */ (error).name,
			message: /** @type {Error} */ (error).message
		};
	} finally {
		fs.writeFileSync(file, source);
	}
	process.stdout.write(
		JSON.stringify({
			inputHash: createHash("sha256").update(source).digest("hex"),
			observation: { calls, lines, threw, goal, namespace, probe }
		}) + "\n"
	);
})().catch((error) => {
	process.stderr.write(/** @type {Error} */ (error).stack + "\n");
	process.exitCode = 1;
});
