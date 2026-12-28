"use strict";

const fs = require("fs");
const vm = require("vm");

/** @typedef {string | number | bigint | boolean | null | undefined | Error} LoggedValue */

(async () => {
	const [, , file, goal] = process.argv;
	/** @type {string[]} */
	const lines = [];
	const probe = { strict: false, arguments: false };
	const context = vm.createContext({
		console: {
			/** @param {...LoggedValue} values the source's written output */
			log(...values) {
				lines.push(values.map(String).join(" "));
			}
		},
		__computedKeyProbe: probe
	});
	const code = fs.readFileSync(file, "utf8");
	/** @type {string[] | null} */
	let namespace = null;
	/** @type {{ constructor: string, name: string, message: string } | null} */
	let threw = null;
	try {
		if (goal === "module") {
			// The native Module API reads the original bytes. Bun's file loader
			// replaces 0/0 with a shadowable NaN before its module parser runs.
			const module = new vm.SourceTextModule(
				'globalThis.__computedKeyProbe.strict=(function(){return this})()===void 0;globalThis.__computedKeyProbe.arguments=(function(a){a=2;return arguments[0]})(1)===1;if(!globalThis.__computedKeyProbe.strict||!globalThis.__computedKeyProbe.arguments)throw Error("Not Module");\n' +
					code + "\nexport {};",
				{ context, identifier: file }
			);
			await module.link(() => {
				throw new Error("unexpected fixture import");
			});
			await module.evaluate({ timeout: 1000 });
			namespace = Object.keys(module.namespace);
		} else if (goal === "script") {
			new vm.Script(code).runInContext(context, { timeout: 1000 });
		} else {
			throw new Error("unknown fixture goal");
		}
	} catch (error) {
		const problem = /** @type {Error} */ (error);
		threw = {
			constructor: problem.constructor.name,
			name: problem.name,
			message: problem.message
		};
	}
	process.stdout.write(JSON.stringify({ lines, threw, goal, namespace, probe }) + "\n");
})().catch((error) => {
	console.error(error);
	process.exitCode = 1;
});
