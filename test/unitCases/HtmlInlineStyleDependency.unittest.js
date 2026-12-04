"use strict";

const { RawSource, ReplaceSource } = require("webpack-sources");
const HtmlInlineStyleDependency = require("../../lib/dependencies/html/HtmlInlineStyleDependency");

/** @import { DependencyTemplateContext } from "../../lib/template/DependencyTemplate" */
/** @import Module, { CodeGenerationResult } from "../../lib/module/Module" */
/** @import ModuleGraph from "../../lib/graph/ModuleGraph" */
/** @import CodeGenerationResults from "../../lib/module/CodeGenerationResults" */

describe("HtmlInlineStyleDependency", () => {
	/**
	 * @param {string} css the processed CSS the style module generates
	 * @returns {{ code: string, seconds: number }} the attribute written back and how long it took
	 */
	const writeBack = (css) => {
		const page = '<div style="x">';
		const dep = new HtmlInlineStyleDependency(
			"data:text/css,x",
			[12, 13],
			true
		);
		const module = /** @type {Module} */ ({});
		/** @type {Pick<ModuleGraph, "getModule">} */
		const moduleGraph = { getModule: () => module };
		/** @type {Pick<CodeGenerationResult, "sources">} */
		const result = { sources: new Map([["css-text", new RawSource(css)]]) };
		/** @type {Pick<CodeGenerationResults, "get">} */
		const codeGenerationResults = {
			get: () => /** @type {CodeGenerationResult} */ (result)
		};
		// only what the template reads
		/** @type {Pick<DependencyTemplateContext, "module" | "moduleGraph" | "runtime" | "codeGenerationResults">} */
		const partialContext = {
			module: /** @type {Module} */ ({ buildInfo: {} }),
			moduleGraph: /** @type {ModuleGraph} */ (moduleGraph),
			runtime: undefined,
			codeGenerationResults: /** @type {CodeGenerationResults} */ (
				codeGenerationResults
			)
		};
		const templateContext = /** @type {DependencyTemplateContext} */ (
			partialContext
		);
		const source = new ReplaceSource(new RawSource(page));
		const start = process.hrtime.bigint();
		new HtmlInlineStyleDependency.Template().apply(
			dep,
			source,
			templateContext
		);
		const seconds = Number(process.hrtime.bigint() - start) / 1e9;
		return { code: /** @type {string} */ (source.source()), seconds };
	};

	it("drops the trailing whitespace of an attribute's CSS", () => {
		expect(writeBack("color:red \n\t").code).toBe('<div style="color:red">');
	});

	// Trimming once took time quadratic in a run of whitespace inside the CSS:
	// about 30 seconds for this one, and milliseconds now.
	it("trims an attribute's CSS in time linear in a long whitespace run", () => {
		const { code, seconds } = writeBack(
			`color:red;${" ".repeat(200000)}background:red\n`
		);
		expect(seconds).toBeLessThan(5);
		expect(code.startsWith('<div style="color:red;')).toBe(true);
		expect(code.endsWith(' background:red">')).toBe(true);
	});
});
