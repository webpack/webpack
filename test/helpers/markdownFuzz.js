"use strict";

const { markdown } = require("webpack");
const { addFuzzReports } = require("./fuzzFindings");
const { runProperty } = require("./fuzzProperty");
const { loadMarkdownCorpus } = require("./markdownCorpus");
const { toMdast } = require("./markdownMdast");
const { requireEsmPackage } = require("./requireEsmPackage");

const fc = requireEsmPackage("fast-check");

/** @import { MarkdownParseOptions } from "../../lib/markdown/syntax-parser.js" */
/** @typedef {Awaited<ReturnType<typeof import("./markdownReference").loadMarkdownReference>>} MarkdownReference */
/** @typedef {{ finding: string, body: string }} MarkdownFuzzReport */

/**
 * @param {string} name environment variable
 * @param {number} fallback the default
 * @param {number} minimum the smallest accepted value
 * @returns {number} an explicit integer or the default
 */
const integerFrom = (name, fallback, minimum) => {
	const raw = process.env[name];
	if (raw === undefined || raw === "") return fallback;
	const value = Number(raw);
	if (!Number.isSafeInteger(value) || value < minimum) {
		throw new Error(`${name} must be an integer >= ${minimum}, got ${raw}`);
	}
	return value;
};

/**
 * @param {MarkdownReference} reference independent parsers and renderer
 * @param {string} source one generated Markdown document
 * @param {MarkdownParseOptions} options its dialect
 * @returns {{ finding: string, message: string } | null} its first disagreement
 */
const markdownDifference = (reference, source, options) => {
	const actualTree = toMdast(source, options);
	const expected = reference.compare(source, actualTree, options);
	if (expected.difference !== null) {
		// Where commonmark.js agrees with webpack, micromark is what deviates.
		if (reference.confirms(source, actualTree, options)) return null;
		return { finding: "parser", message: expected.difference };
	}
	for (const mode of /** @type {const} */ (["beautify", "minify", "copy"])) {
		const processor = new markdown.syntax.SourceProcessor();
		// Copy and print have separate overloads, so narrow before each call.
		/** @type {string} */
		let code;
		if (mode === "copy") {
			code = processor.process(source, { mode: "copy", ...options }).code;
		} else {
			code = processor.process(source, { mode, ...options }).code;
		}
		const actual = reference.compare(code, actualTree, options);
		if (actual.html !== expected.html) {
			return {
				finding: `HTML in ${mode}`,
				message: `Printed: ${JSON.stringify(
					code
				)}\nExpected HTML: ${JSON.stringify(
					expected.html
				)}\nActual HTML: ${JSON.stringify(actual.html)}`
			};
		}
	}
	return null;
};

/**
 * Shrink compositions of independently sourced examples with a reproducible seed.
 * @param {MarkdownReference} reference the ESM oracle loaded before the property
 * @param {"commonmark" | "gfm"} dialect the language under test
 * @returns {Promise<void>} once every report is written
 */
const fuzzMarkdown = async (reference, dialect) => {
	const seed = integerFrom("FUZZ_SEED", 7, -2147483648);
	const numRuns = integerFrom("FUZZ_RUNS", 100, 1);
	const most = integerFrom("FUZZ_FINDINGS", 1, 1);
	const pieces = loadMarkdownCorpus()
		.cases.filter((testCase) => testCase.source === dialect)
		.map((testCase) => testCase.markdown);
	const documents = fc
		.tuple(
			fc.array(fc.constantFrom(...pieces), { minLength: 1, maxLength: 3 }),
			fc.constantFrom("", "\n", "\n\n"),
			fc.boolean()
		)
		.map(([parts, separator, crlf]) => {
			const source = parts.join(separator);
			return crlf ? source.replace(/\n/g, "\r\n") : source;
		});
	/** @type {Set<string>} */
	const named = new Set();
	/** @type {MarkdownFuzzReport[]} */
	const reports = [];
	while (reports.length < most) {
		/** @type {string | undefined} */
		let originalSource;
		const result = await runProperty(
			fc.property(documents, (source) => {
				const difference = markdownDifference(reference, source, { dialect });
				if (difference !== null && !named.has(difference.finding)) {
					if (originalSource === undefined) {
						originalSource = source;
					}
					throw new Error(`${difference.finding}\n${difference.message}`);
				}
			}),
			{ seed, numRuns }
		);
		if (!result.failed) break;
		if (result.counterexample === null) {
			throw new Error(
				`Markdown fuzz seed ${seed} failed without a counterexample`
			);
		}
		const source = result.counterexample[0];
		// A property can throw any JavaScript value; narrow the captured failure.
		/** @type {ThrownValue} */
		const error = result.errorInstance;
		const message = error instanceof Error ? error.message : String(error);
		const finding = message.split("\n", 1)[0];
		if (named.has(finding)) break;
		named.add(finding);
		reports.push({
			finding: `${dialect}: ${finding}`,
			body: `Replay: FUZZ_SEED=${seed} FUZZ_RUNS=${numRuns} FUZZ_FINDINGS=${most} yarn test:fuzz --testNamePattern=${dialect}\nShrink path: ${
				result.counterexamplePath
			}\n\nOriginal input (JSON):\n${JSON.stringify(
				originalSource === undefined ? source : originalSource
			)}\n\nMinimized input (JSON):\n${JSON.stringify(source)}\n\n${message}`
		});
	}
	if (reports.length === 0) return;
	addFuzzReports(reports);
	throw new Error(
		reports.map((report) => `${report.finding}\n${report.body}`).join("\n\n")
	);
};

module.exports = { fuzzMarkdown, markdownDifference };
