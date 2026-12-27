"use strict";
const fs = require("fs"),
	vm = require("vm"),
	{ pathToFileURL } = require("url");
(async () => {
	const [, , file, goal] = process.argv,
		lines = [],
		probe = { strict: false, arguments: false },
		capture = {
			log(...values) {
				lines.push(values.map(String).join(" "));
			}
		};
	let namespace = null,
		threw = null;
	const code = fs.readFileSync(file, "utf8");
	try {
		if (goal === "module") {
			Object.assign(globalThis, {
				console: capture,
				record: (...v) => lines.push("effect " + v.map(String).join(" ")),
				unknown: 3,
				__updateProbe: probe
			});
			fs.writeFileSync(
				file,
				'globalThis.__updateProbe.strict=(function(){return this})()===void 0;globalThis.__updateProbe.arguments=(function(a){a=2;return arguments[0]})(1)===1;if(!globalThis.__updateProbe.strict||!globalThis.__updateProbe.arguments)throw "Not Module";\n' +
					code +
					"\nexport {};"
			);
			namespace = Object.keys(await import(pathToFileURL(file).href));
		} else
			new vm.Script(code).runInNewContext(
				{
					console: capture,
					record: (...v) => lines.push("effect " + v.map(String).join(" ")),
					unknown: 3
				},
				{ timeout: 1000 }
			);
	} catch (error) {
		threw = {
			constructor: error.constructor && error.constructor.name,
			name: error.name,
			message: error.message
		};
	}
	process.stdout.write(
		JSON.stringify({ lines, threw, goal, namespace, probe }) + "\n"
	);
})().catch((e) => {
	console.error(e);
	process.exitCode = 1;
});
