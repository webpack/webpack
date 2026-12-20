"use strict";

const path = require("path");
const { measureInWorker } = require("../../../tooling/compare-tools-harness");
const { fixture } = require("../../helpers/fixture");

/** @type {[string, string, string, string, string][]} */
const CASES = [
	[
		"css",
		"webpack",
		"webpack printer",
		fixture(
			"css",
			"css-syntax-minify-token-boundary-safety-consumes-a-crlf-pair-as-one-escape"
		),
		"color"
	],
	[
		"html",
		"webpack",
		"webpack printer",
		fixture(
			"html",
			"builtin-embedded-renderer-what-it-loads-keeps-the-css-parser-out-of-an-html-or-2"
		),
		"hi"
	],
	[
		"xml",
		"webpack",
		"webpack printer",
		fixture(
			"xml",
			"source-processor-node-path-edits-edits-a-template-s-content-and-an-xml-document"
		),
		"<a>"
	],
	[
		"js",
		"webpack printer (format only)",
		"webpack printer (format only)",
		fixture("javascript", "one-pass-dead-zone-moved-read"),
		"console"
	],
	[
		"markdown",
		"webpack (CommonMark)",
		"",
		fixture("markdown", "atx-heading-paragraph-emphasis-and-fenced-code"),
		"Hello"
	],
	[
		"markdown",
		"webpack (GFM)",
		"",
		fixture("markdown", "atx-heading-paragraph-emphasis-and-fenced-code"),
		"Hello"
	]
];

describe("comparison stages across languages", () => {
	it.each(CASES)(
		"copies %s source exactly through its webpack copy adapters (%s)",
		async (language, readable, _compact, source) => {
			const entry = path.resolve(
				__dirname,
				`../../../tooling/compare-${language}-tools.js`
			);
			const name = language === "js" ? "webpack" : readable;
			for (const stage of ["print:copy", "copy"]) {
				const result = await measureInWorker(entry, stage, name, source);
				expect(result).not.toHaveProperty("error");
				if ("error" in result) throw new Error(result.error);
				expect(result.code).toBe(source);
				expect(result.second).toEqual({ stable: true, delta: 0 });
			}
		}
	);

	it("copies the parsed PostCSS tree without changing escapes or CRLF layout", async () => {
		const entry = path.resolve(
			__dirname,
			"../../../tooling/compare-css-tools.js"
		);
		const source = fixture(
			"css",
			"css-syntax-minify-token-boundary-safety-consumes-a-crlf-pair-as-one-escape"
		);
		for (const stage of ["print:copy", "copy"]) {
			const result = await measureInWorker(entry, stage, "postcss", source);
			expect(result).not.toHaveProperty("error");
			if ("error" in result) throw new Error(result.error);
			expect(result.code).toBe(source);
			expect(result.second).toEqual({ stable: true, delta: 0 });
		}
	});

	it.each(CASES)(
		"prints a freshly prepared %s AST with %s and matches the combined operation",
		async (language, readable, compact, source, expected) => {
			const entry = path.resolve(
				__dirname,
				`../../../tooling/compare-${language}-tools.js`
			);
			for (const [mode, name] of [
				["beautify", readable],
				["minify", compact]
			]) {
				if (!name) continue;
				const printed = await measureInWorker(
					entry,
					`print:${mode}`,
					name,
					source
				);
				const combined = await measureInWorker(entry, mode, name, source);
				expect(printed).not.toHaveProperty("error");
				expect(combined).not.toHaveProperty("error");
				if ("error" in printed || "error" in combined)
					throw new Error("comparison failed");
				expect(printed.code).toBe(combined.code);
				expect(printed.code).toContain(expected);
				expect(printed.second).toEqual({ stable: true, delta: 0 });
			}
		}
	);
});
