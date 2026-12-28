"use strict";
const fs = require("fs");
const vm = require("vm");
const { pathToFileURL } = require("url");
(async () => {
	const [, , file, goal] = process.argv;
	/** @type {string[]} */
	const lines = [];
	const probe = {
		strict: false,
		arguments: false,
		commonjs: false,
		eventHandler: false
	};
	const capture = {
		/** @param {...unknown} values the written values */
		log(...values) {
			lines.push(values.map(String).join(" "));
		}
	};
	/** @type {string[] | null} */
	let namespace = null;
	/** @type {{constructor: string, name: string, message: string} | null} */
	let threw = null;
	const code = fs.readFileSync(file, "utf8");
	try {
		if (goal === "module") {
			Object.assign(globalThis, {
				console: capture,
				__deleteNativeProbe: probe
			});
			fs.writeFileSync(
				file,
				'globalThis.__deleteNativeProbe.strict=(function(){return this})()===void 0;globalThis.__deleteNativeProbe.arguments=(function(a){a=2;return arguments[0]})(1)===1;if(!globalThis.__deleteNativeProbe.strict||!globalThis.__deleteNativeProbe.arguments)throw Error("Not Module");\n' +
					code +
					"\nexport {};"
			);
			namespace = Object.keys(await import(pathToFileURL(file).href));
		} else if (goal === "commonjs") {
			Object.assign(globalThis, {
				console: capture,
				__deleteNativeProbe: probe
			});
			fs.writeFileSync(
				file,
				'globalThis.__deleteNativeProbe.commonjs=typeof module==="object"&&this===module.exports&&arguments.length===5;if(!globalThis.__deleteNativeProbe.commonjs)throw Error("Not CommonJS");\n' +
					code
			);
			require(file);
		} else if (goal === "event-handler") {
			const context = vm.createContext({
				console: capture,
				__deleteNativeProbe: probe
			});
			new vm.Script(
				'Function("event", "globalThis.__deleteNativeProbe.eventHandler=event.kind===\\\"compound\\\"&&this.kind===\\\"receiver\\\";\\n"+' +
					JSON.stringify(code) +
					').call({kind:"receiver"},{kind:"compound"})'
			).runInContext(context, { timeout: 1000 });
		} else {
			new vm.Script(code).runInNewContext(
				{ console: capture },
				{ timeout: 1000 }
			);
		}
	} catch (error) {
		const problem = /** @type {Error} */ (error);
		threw = {
			constructor: problem.constructor.name,
			name: problem.name,
			message: problem.message
		};
	}
	process.stdout.write(
		JSON.stringify({ lines, threw, goal, namespace, probe }) + "\n"
	);
})().catch((error) => {
	process.stderr.write(String(error));
	process.exitCode = 1;
});
