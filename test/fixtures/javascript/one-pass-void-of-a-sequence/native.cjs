"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

// Initialize the host streams before the source compartment runs.
process.stdout.write("");
process.stderr.write("");
const [, , file, output] = process.argv;
const input = /** @type {{ code: string, goal: "script" | "module" }} */ (
	JSON.parse(fs.readFileSync(file, "utf8"))
);
const context = vm.createContext({ console });
new vm.Script(
	fs.readFileSync(path.join(__dirname, "goal-bootstrap.mjs"), "utf8")
).runInContext(context);
/** @type {{ completed: boolean, threw: { name: string, message: string } | null, goal: "script" | "module", probe: boolean[] | null, namespace: string[] | null, infrastructureError: string | null }} */
const report = {
	completed: false,
	threw: null,
	goal: input.goal,
	probe: null,
	namespace: null,
	infrastructureError: null
};
const probe =
	"\n;globalThis.__ownedVoidGoal=[(function(){return this})()===void 0,(function(value){arguments[0]=3;return value===1})(1)];";

/** @returns {Promise<void>} when the exact source goal finishes */
async function main() {
	/** @type {import("vm").SourceTextModule | undefined} */
	let module;
	try {
		if (input.goal === "module") {
			module = new vm.SourceTextModule(input.code + probe, {
				context,
				identifier: "undefined-tail.js"
			});
			await module.link(() => {
				throw Error("unexpected source import");
			});
			await module.evaluate({ timeout: 2000 });
		} else {
			new vm.Script(input.code + probe, {
				filename: "undefined-tail.js"
			}).runInContext(context, { timeout: 2000 });
		}
		report.completed = true;
	} catch (error) {
		const problem = /** @type {Error} */ (error);
		report.threw = { name: problem.name, message: problem.message };
	}
	try {
		if (report.completed) {
			report.probe = Array.from(
				/** @type {{ __ownedVoidGoal: boolean[] }} */ (context).__ownedVoidGoal
			);
			if (
				input.goal === "module" &&
				(report.probe[0] !== true || report.probe[1] !== true)
			) {
				throw Error("actual Module strictness probe failed");
			}
		}
		if (module) report.namespace = Object.keys(module.namespace);
	} catch (error) {
		report.infrastructureError = /** @type {Error} */ (error).message;
		process.exitCode = 2;
	}
	fs.writeFileSync(output, `${JSON.stringify(report)}\n`);
}

main().catch((error) => {
	report.infrastructureError = /** @type {Error} */ (error).message;
	fs.writeFileSync(output, `${JSON.stringify(report)}\n`);
	process.exitCode = 2;
});
