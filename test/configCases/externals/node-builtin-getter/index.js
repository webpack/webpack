import { readFileSync } from "fs";

const path = require("path");
const join = require("join");
const external = require("external");

// Patterns, so the asserted phrases never appear verbatim in this file, which is
// itself embedded into the bundle being inspected; a minimizer renames and re-quotes.
const quoted = (name) => `["'\`]${name}["'\`]`;
const getter = (name) => `process\\.getBuiltinModule\\(${quoted(name)}\\)`;

const source = readFileSync(
	path.join(
		__STATS__.children[__STATS_I__].outputPath,
		`bundle${__STATS_I__}.mjs`
	),
	"utf-8"
);

/**
 * @param {string} name request
 * @returns {RegExp} a call of the `createRequire` result with that request
 */
const createRequire = (name) => {
	const imported = /import\s*\{\s*createRequire as ([\w$]+)\s*\}\s*from\s*["'`]node:module["'`]/.exec(
		source
	);
	const required =
		imported &&
		new RegExp(
			`([\\w$]+)\\s*=\\s*${imported[1].replace(/\$/g, "\\$")}\\(import\\.meta\\.url\\)`
		).exec(source);
	const callee = required ? required[1].replace(/\$/g, "\\$") : "__never__";
	return new RegExp(`(?<![\\w$])${callee}\\(${quoted(name)}\\)`);
};

it("should load each external at runtime", () => {
	expect(typeof readFileSync).toBe("function");
	expect(join).toBe(path.join);
	expect(typeof external.SyncHook).toBe("function");
});

it("should keep ESM imports of builtins static", () => {
	expect(source).toMatch(/(?:^|;)\s*import\s*[^;]+?\s*from\s*["'`]fs["'`]/m);
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(source).toMatch(/^import .+ from "fs";$/m);
	}
});

it("should read required builtins through the getter when the target has it", () => {
	if (__STATS_I__ === 0) {
		// a node target needs neither the `process` nor the getter `typeof` guard
		expect(source).toMatch(new RegExp(`exports\\s*=\\s*${getter("path")}(?!\\.)`));
		expect(source).toMatch(new RegExp(`exports\\s*=\\s*${getter("path")}\\.join`));
		expect(source).not.toMatch(createRequire("path"));
	} else {
		expect(source).toMatch(createRequire("path"));
		expect(source).not.toMatch(new RegExp(getter("path")));
	}
	expect(source).toMatch(createRequire("tapable"));
});
