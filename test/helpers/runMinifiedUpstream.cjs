"use strict";

const fs = require("fs");
const Module = /** @type {Loader} */ (require("module"));
const path = require("path");

/**
 * Node's loader returns arbitrary module exports; this bridge preserves that API.
 * @typedef {typeof import("module") & {
 * _load(request: string, parent: NodeModule | undefined, isMain?: boolean): EXPECTED_ANY,
 * _resolveFilename(request: string, parent: NodeModule | undefined, isMain?: boolean): string,
 * }} Loader
 */
const [name, bundle] = process.argv.slice(2);
const library = require.resolve(name === "events" ? "events/" : "zod");
const load = Module._load;

/**
 * @param {string[][]} rows the upstream parameter table
 * @returns {(title: string, callback: (...values: string[]) => void | Promise<void>) => void} registers every row
 */
const each = (rows) => (title, callback) => {
	const { test } = require("node:test");
	const { format } = require("util");

	for (const row of rows) test(format(title, ...row), () => callback(...row));
};

/**
 * Replace only the tested library; upstream assertions remain unminified.
 * @param {string} request the module requested
 * @param {NodeModule | undefined} parent the requesting module
 * @param {boolean=} isMain whether it is the entry
 * @returns {EXPECTED_ANY} Node's arbitrary module exports
 */
Module._load = function _load(request, parent, isMain) {
	if (name === "zod" && request === "vitest") {
		const { describe, test } = require("node:test");
		const { expect } = require("expect");

		// Vitest accepts a diagnostic message; assertion values remain arbitrary.
		const compatibleExpect = (/** @type {EXPECTED_ANY} */ value) =>
			expect(value);
		return {
			test: Object.assign(test, { each }),
			describe,
			expect: Object.assign(compatibleExpect, expect)
		};
	}
	if (
		(name === "zod" && (request === "zod" || request === "zod/v4")) ||
		Module._resolveFilename(request, parent, isMain) === library
	) {
		return load.call(this, bundle, parent, isMain);
	}
	return load.call(this, request, parent, isMain);
};

/**
 * Transpiles zod's own tests and registers them with Node's test runner.
 * @returns {Promise<void>} settles once every test is registered
 */
const runZodTests = async () => {
	// An ES module, which Node.js can't `require` before 22.12.
	const { API, ModuleKind, ScriptTarget } = await import("typescript/sync");

	const root = path.dirname(require.resolve("zod/package.json"));
	// These upstream files use runtime matchers shared by Vitest and Jest.
	const files = [
		"base",
		"nullable",
		"async-parsing",
		"datetime",
		"description",
		"iban",
		"credit-card",
		"in-out",
		"to-json-schema-methods"
	];
	const api = new API();
	for (const file of files) {
		const filename = path.join(root, "src/v4/classic/tests", `${file}.test.ts`);
		const { outputText } = api.transpileModule(
			fs.readFileSync(filename, "utf8"),
			{
				compilerOptions: {
					module: ModuleKind.CommonJS,
					target: ScriptTarget.ES2020
				},
				fileName: filename
			}
		);
		const compiled = new Module(filename, module);
		compiled.filename = filename;
		compiled.paths = module.paths;
		/** @type {NodeModule & { _compile(source: string, filename: string): void }} */ (
			compiled
		)._compile(outputText, filename);
	}
	api.close();
};

if (name === "events") {
	require(path.join(path.dirname(library), "tests/index.js"));
} else if (name === "zod") {
	runZodTests();
} else {
	throw new Error(`Unknown upstream package: ${name}`);
}
