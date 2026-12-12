"use strict";

const fs = require("fs");
const path = require("path");

const emitted = (name) =>
	fs.readFileSync(path.resolve(__dirname, name), "utf-8");

it("should emit both phases natively for the deno target", () => {
	const content = emitted("deno-phases.mjs");

	expect(content).toMatch(
		/import defer\s*\*\s*as [\w$]+\s*from\s*["'`]ext-defer["'`]/
	);
	expect(content).toMatch(
		/import source [\w$]+\s*from\s*["'`]ext-source["'`]/
	);
});

it("should hand a dynamic source phase the namespace shape consumers unwrap", () => {
	const content = emitted("deno-phases.mjs");

	// a minimizer re-quotes, renames the parameter and drops the key's quotes
	expect(content).toMatch(/import\.defer\(["'`]ext-import-defer["'`]\)/);
	expect(content).toMatch(
		/import\.source\(["'`]ext-import-source["'`]\)\.then\(\(?(\w+)\)?\s*=>\s*\(\{\s*["'`]?default["'`]?:\s*\1\s*\}\)\)/
	);
});

it("should keep an unused source binding out of the eager form", () => {
	const content = emitted("concat-phases.mjs");

	// `import "ext-source"` here would evaluate the module the phase asked to keep unevaluated.
	expect(content).toMatch(
		/import source [\w$]+\s*from\s*["'`]ext-source["'`]/
	);
	expect(content).not.toMatch(/import\s*["'`]ext-source["'`]/);
});

it("should keep one request imported in two phases as two imports", () => {
	for (const name of ["deno-phases.mjs", "concat-phases.mjs"]) {
		const content = emitted(name);

		expect(content).toMatch(/import defer\s*\*\s*as [\w$]+\s*from\s*["'`]ext-both["'`]/);
		expect(content).toMatch(/import source [\w$]+\s*from\s*["'`]ext-both["'`]/);
	}
});

it("should emit the source phase natively for the node target", () => {
	expect(emitted("node-phases.mjs")).toMatch(
		/import source [\w$]+\s*from\s*["'`]ext-source["'`]/
	);
});
