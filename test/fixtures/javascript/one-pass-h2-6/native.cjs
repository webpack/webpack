"use strict";

const fs = require("fs");
const vm = require("vm");
const { pathToFileURL } = require("url");

(async () => {
	const [, , file, goal, report] = process.argv;
	const source = fs.readFileSync(file, "utf8");
	try {
		if (goal === "module") {
			// Bun needs an ESM marker in the actual program, not an outer wrapper.
			fs.writeFileSync(
				file,
				`${source}\nexport {};\nif ((function(){return this})() !== void 0 || (function(a){a=2;return arguments[0]})(1) !== 1) throw "Module goal is not strict";\n`
			);
			try {
				const namespace =
					/** @type {{ probe?: (handler: null | ((callback: (value: number) => void) => void)) => void }} */ (
						await import(pathToFileURL(file).href)
					);
				if (report === "probe") {
					process.stdout.write(
						`namespace ${JSON.stringify(Object.keys(namespace))} ${typeof namespace.probe}\n`
					);
					if (namespace.probe === undefined) throw Error("Missing probe");
					namespace.probe(null);
					namespace.probe((callback) => {
						process.stdout.write(`positive ${callback(7)}\n`);
					});
				}
			} finally {
				fs.writeFileSync(file, source);
			}
		} else {
			new vm.Script(source).runInNewContext({ console }, { timeout: 1000 });
		}
	} catch (caught) {
		const error = /** @type {Error} */ (caught);
		process.stdout.write(
			`@@UNCAUGHT ${JSON.stringify({
				constructor: error.constructor.name,
				name: error.name,
				message: error.message,
				typeError: error instanceof TypeError
			})}\n`
		);
	}
})().catch((error) => {
	console.error(error);
	process.exitCode = 1;
});
