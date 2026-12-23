"use strict";

const fs = require("fs");
const { createRequire } = require("module");
const path = require("path");
const vm = require("vm");
const transform = require("../../harness/coverageTransform");

const rootDir = path.join(__dirname, "../../..");
const filename = path.join(rootDir, "lib/example.js");
const fixtures = path.join(__dirname, "../../fixtures/coverage-transform");
const source = fs.readFileSync(path.join(fixtures, "index.js"), "utf8");
const ignored = fs.readFileSync(path.join(fixtures, "ignored.js"), "utf8");

/** @typedef {{ s: Record<string, number>, f: Record<string, number>, b: Record<string, number[]>, statementMap: Record<string, { start: { line: number, column: number }, end: { line: number, column: number } }> }} FileCoverage */

/**
 * @param {string} code instrumented code
 * @returns {{ exported: string[], coverage: FileCoverage }} what it exports, and its coverage once collected
 */
const run = (code) => {
	/** @type {vm.Context} */
	const context = vm.createContext({ module: { exports: [] } });
	vm.runInContext(code, context);
	transform.collectHits(/** @type {typeof globalThis} */ (context));
	return {
		exported: [...context.module.exports],
		coverage: context.__coverage__[filename]
	};
};

/**
 * @param {FileCoverage} coverage a file's coverage
 * @returns {boolean[][]} which statements, functions and branches ran
 */
const reached = ({ s, f, b }) =>
	[s, f, ...Object.values(b)].map((counts) =>
		Object.values(counts).map((count) => count > 0)
	);

/** @typedef {Parameters<typeof transform.process>[2]} Options */

const options = /** @type {Options} */ ({
	instrument: true,
	config: { rootDir }
});

describe("coverageTransform", () => {
	it("should cover what istanbul's own counters cover", () => {
		const jestRequire = createRequire(require.resolve("@jest/transform"));
		const own = run(
			jestRequire("@babel/core").transformSync(source, {
				babelrc: false,
				configFile: false,
				filename,
				plugins: [
					[
						jestRequire("babel-plugin-istanbul").default,
						{ cwd: rootDir, exclude: [], extension: false }
					]
				]
			}).code
		);
		const { code } = transform.process(source, filename, options);
		const cheap = run(code);

		expect(code).not.toMatch(/\(\)\.[sfb]\[/);
		expect(cheap.exported).toEqual(["one", "one", "zero", "none"]);
		expect(cheap.exported).toEqual(own.exported);
		expect(reached(cheap.coverage)).toEqual(reached(own.coverage));
		expect(cheap.coverage.statementMap).toEqual(own.coverage.statementMap);
		expect(reached(cheap.coverage).flat()).toContain(false);
	});

	it("should keep the source where nothing is instrumented", () => {
		expect(
			transform.process(source, filename, { ...options, instrument: false })
		).toEqual({ code: source });
		expect(transform.process(ignored, filename, options).code).not.toContain(
			"__COVERAGE_HITS__"
		);
	});
});
