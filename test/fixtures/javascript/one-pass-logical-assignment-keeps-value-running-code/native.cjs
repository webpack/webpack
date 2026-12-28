"use strict";

const fs = require("fs");
const vm = require("vm");
const { pathToFileURL } = require("url");

/** @typedef {string | number | bigint | boolean | null | undefined | Error} LoggedValue */

(async () => {
	const [, , file, goal, protocol] = process.argv;
	/** @type {string[]} */
	const lines = [];
	const probe = { strict: false, arguments: false };
	const capture = {
		/** @param {...LoggedValue} values the written scalar values */
		log(...values) {
			lines.push(values.map(String).join(" "));
		}
	};
	const runtimeConsole =
		protocol === "untrusted-console" ? { log: 0 } : capture;
	/** @param {...LoggedValue} values a fixture's ordered effects */
	const record = (...values) =>
		lines.push("effect " + values.map(String).join(" "));
	/** @type {string[] | null} */
	let namespace = null;
	/** @type {{ constructor: string, name: string, message: string } | null} */
	let threw = null;
	const code = fs.readFileSync(file, "utf8");
	try {
		if (goal === "module") {
			Object.assign(globalThis, {
				console: runtimeConsole,
				record,
				unknown: 3,
				__updateProbe: probe
			});
			fs.writeFileSync(
				file,
				'globalThis.__updateProbe.strict=(function(){return this})()===void 0;globalThis.__updateProbe.arguments=(function(a){a=2;return arguments[0]})(1)===1;if(!globalThis.__updateProbe.strict||!globalThis.__updateProbe.arguments)throw Error("Not Module");\n' +
					code +
					"\nexport {};"
			);
			const imported = /** @type {{ probe?: (handler: null) => void }} */ (
				await import(pathToFileURL(file).href)
			);
			namespace = Object.keys(imported);
			if (typeof imported.probe === "function") imported.probe(null);
		} else {
			new vm.Script(code).runInNewContext(
				{ console: runtimeConsole, record, unknown: 3 },
				{ timeout: 1000 }
			);
		}
	} catch (error) {
		// These written guards throw native Errors, including those from another realm.
		const problem = /** @type {Error} */ (error);
		threw = {
			constructor: problem.constructor.name,
			name: problem.name,
			message: problem.message
		};
	}
	await Promise.resolve();
	process.stdout.write(
		JSON.stringify({ lines, threw, goal, namespace, probe }) + "\n"
	);
})().catch((error) => {
	console.error(error);
	process.exitCode = 1;
});
