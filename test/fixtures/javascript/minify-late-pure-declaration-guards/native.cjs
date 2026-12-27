"use strict";

const fs = require("fs");
const vm = require("vm");
const { pathToFileURL } = require("url");

/**
 * Executes an owned temporary fixture copy under its actual source goal.
 * @returns {Promise<void>} when execution finishes
 */
async function main() {
	const [, , file, goal, report] = process.argv;
	if (goal === "module") {
		// Bun can load a .mjs file without ESM syntax as CommonJS. Restore the
		// owned temporary input after enforcing the requested goal.
		const code = fs.readFileSync(file, "utf8");
		fs.writeFileSync(
			file,
			`${code}\nexport {};\nif ((function () { return this; })() !== void 0) throw "Module goal is not strict";\n`
		);
		try {
			const namespace = await import(pathToFileURL(file).href);
			if (report === "probe") {
				const probe =
					/** @type {{ probe: (handler: null | ((callback: (value: number) => number | undefined) => void)) => void }} */ (
						namespace
					).probe;
				if (typeof probe !== "function")
					throw new Error("Missing probe export");
				console.log(
					"namespace",
					JSON.stringify(Object.keys(namespace)),
					typeof probe
				);
				probe(null);
				probe((callback) => console.log("positive", callback(7)));
			} else if (report === "exports") {
				console.log(
					JSON.stringify(
						Object.keys(namespace).map((name) => [name, typeof namespace[name]])
					)
				);
			}
		} finally {
			fs.writeFileSync(file, code);
		}
	} else if (report === "script-global") {
		new vm.Script(fs.readFileSync(file, "utf8")).runInThisContext({
			timeout: 1000
		});
	} else {
		new vm.Script(fs.readFileSync(file, "utf8")).runInNewContext(
			{ console },
			{ timeout: 1000 }
		);
	}
}

main().catch((error) => {
	console.error(error);
	process.exitCode = 1;
});
