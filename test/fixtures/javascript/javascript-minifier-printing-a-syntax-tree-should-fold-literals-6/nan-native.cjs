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
	const probe = { strict: false, arguments: false };
	const capture = {
		/** @template T @param {T[]} values the program's actual output */
		log(...values) {
			calls.push(values.map(String));
		}
	};
	/** @template T @param {T[]} values the effects, in order */
	const record = (...values) => capture.log(...values);
	// The executed program supplies x; its runtime value has no AST type.
	/** @type {{ x: unknown }} */
	let context = { x: null };
	/** @type {string[] | null} */
	let namespace = null;
	/** @type {{ name: string, message: string } | null} */
	let error = null;
	try {
		if (goal === "module") {
			context = Object.assign(global, {
				console: capture,
				record,
				c: 0,
				x: null,
				__nanArrayGoal: probe
			});
			fs.writeFileSync(
				file,
				"global.__nanArrayGoal.strict=(function(){return this})()===void 0;" +
					"global.__nanArrayGoal.arguments=(function(a){a=2;return arguments[0]})(1)===1;\n" +
					source +
					"\nexport {};"
			);
			namespace = Object.keys(await import(pathToFileURL(file).href));
		} else if (goal === "script") {
			const sandbox = {
				console: capture,
				record,
				c: 0,
				x: null,
				__nanArrayGoal: probe
			};
			context = sandbox;
			vm.createContext(sandbox);
			new vm.Script(
				"__nanArrayGoal.strict=(function(){return this})()===void 0;" +
					"__nanArrayGoal.arguments=(function(a){a=2;return arguments[0]})(1)===1;\n" +
					source
			).runInContext(sandbox, { timeout: 1000 });
		} else {
			throw new Error("Unknown NaN array execution goal");
		}
	} catch (caught) {
		error = {
			name: /** @type {Error} */ (caught).name,
			message: /** @type {Error} */ (caught).message
		};
	} finally {
		fs.writeFileSync(file, source);
	}
	const value = JSON.parse(
		JSON.stringify(context.x, (key, /** @type {unknown} */ item) =>
			typeof item === "number"
				? { number: String(item), minusZero: Object.is(item, -0) }
				: item
		)
	);
	process.stdout.write(
		JSON.stringify({
			inputHash: createHash("sha256").update(source).digest("hex"),
			observation: { calls, value, error, goal, namespace, probe }
		}) + "\n"
	);
})().catch((error) => {
	process.stderr.write(/** @type {Error} */ (error).stack + "\n");
	process.exitCode = 1;
});
