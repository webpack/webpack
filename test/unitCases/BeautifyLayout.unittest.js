"use strict";

const webpack = require("webpack");
const { fixture } = require("../helpers/fixture");
const { decodeMappings } = require("../../lib/util/createMappings");

/** @typedef {import("../../lib/util/SourceProcessor").KeptTree} KeptTree */
/** @typedef {import("../../lib/util/SourceProcessor").PrintOptions & { source: string, xml?: boolean }} Options */
/** @typedef {{ code: string, map: import("../../lib/util/SourceProcessor").SourceMap | undefined }} Printed */
/** @typedef {{ print: (source: string | KeptTree, options: Options) => Printed, keep: (source: string, options: Options) => KeptTree }} Processor */

/** @type {Record<"css" | "html" | "xml" | "javascript", () => Processor>} */
const processors = {
	css: () => {
		const processor = new webpack.SourceProcessor(webpack.css.language);
		return {
			print: (source, options) => processor.processSync(source, options),
			keep: (source, options) =>
				processor.processSync(source, {
					...options,
					print: options.mode,
					mode: "tree"
				}).tree
		};
	},
	javascript: () => {
		const processor = new webpack.SourceProcessor(webpack.javascript.language);
		return {
			print: (source, options) => processor.processSync(source, options),
			keep: (source, options) =>
				processor.processSync(source, {
					...options,
					print: options.mode,
					mode: "tree"
				}).tree
		};
	},
	html: () => {
		const processor = new webpack.SourceProcessor(webpack.html.language);
		return {
			print: (source, options) => processor.processSync(source, options),
			keep: (source, options) =>
				processor.processSync(source, {
					...options,
					print: options.mode,
					mode: "tree"
				}).tree
		};
	},
	xml: () => processors.html()
};

describe("beautify document layout", () => {
	for (const [language, name] of /** @type {const} */ ([
		["css", "beautify-empty-rules"],
		["javascript", "beautify-expression-layout"],
		["javascript", "beautify-trailing-comments"],
		["html", "beautify-packed-attributes"],
		["xml", "beautify-packed-attributes"],
		["html", "beautify-canonical-tags"],
		["xml", "beautify-canonical-tags"]
	])) {
		it(`keeps ${language}/${name} stable across widths and kept trees`, () => {
			const processor = processors[language]();
			const source = fixture(language, name);
			for (const printWidth of [30, 40, 80, 120]) {
				const options = {
					xml: language === "xml",
					source: "input",
					mode: /** @type {const} */ ("beautify"),
					format: { comments: /** @type {const} */ ("all") },
					printWidth
				};
				const printed = processor.print(source, options);
				expect(processor.print(printed.code, options).code).toBe(printed.code);
				const tree = processor.keep(source, options);
				try {
					expect(processor.print(tree, options)).toEqual(printed);
				} finally {
					tree.release();
				}
				const minify = {
					...options,
					mode: /** @type {const} */ ("minify"),
					format: { comments: /** @type {const} */ (false) }
				};
				expect(processor.print(printed.code, minify).code).toBe(
					processor.print(source, minify).code
				);
			}
		});
	}
	for (const language of /** @type {const} */ ([
		"css",
		"html",
		"xml",
		"javascript"
	])) {
		it(`preserves ${language} meaning across widths and kept trees`, () => {
			const processor = processors[language]();
			const source = fixture(language, "beautify-document-layout");
			const options = {
				xml: language === "xml",
				source: "input",
				mode: /** @type {const} */ ("beautify"),
				printWidth: 40,
				tabWidth: 4
			};
			const printed = processor.print(source, options);
			expect(printed.code).toMatchSnapshot();
			expect(processor.print(printed.code, options).code).toBe(printed.code);
			const tree = processor.keep(source, options);
			try {
				expect(processor.print(tree, options)).toEqual(printed);
			} finally {
				tree.release();
			}
			const minified = processor.print(source, {
				...options,
				mode: "minify"
			}).code;
			expect(
				processor.print(printed.code, { ...options, mode: "minify" }).code
			).toBe(minified);
			expect(
				processor.print(source, {
					...options,
					mode: "minify",
					printWidth: 1,
					tabWidth: 0
				}).code
			).toBe(minified);
		});
	}

	it.each(["beautify-document-layout", "beautify-expression-layout"])(
		"maps JavaScript names after indentation and wrapping in %s",
		(name) => {
			const source = fixture("javascript", name);
			const { code, map } = new webpack.SourceProcessor(
				webpack.javascript.language
			).processSync(source, {
				mode: "beautify",
				source: "input.js",
				printWidth: 40
			});
			const original = source.split("\n");
			const generated = code.split("\n");
			const lines = decodeMappings(map.mappings);
			/** @type {Set<string>} */
			const names = new Set();
			for (let i = 0; i < lines.length; i++) {
				for (const segment of lines[i]) {
					if (segment.length !== 5) continue;
					const name = map.names[segment[4]];
					names.add(name);
					expect(generated[i].slice(segment[0]).startsWith(name)).toBe(true);
					expect(original[segment[2]].slice(segment[3]).startsWith(name)).toBe(
						true
					);
				}
			}
			expect(names.size).toBeGreaterThan(0);
			if (name === "beautify-document-layout") {
				expect(names.has("thirdArgument")).toBe(true);
				expect(names.has("draw")).toBe(true);
			}
		}
	);

	it("formats visitor edits through the same document layout", () => {
		const { SourceProcessor } = webpack;
		const javascriptLanguage = webpack.javascript.language;
		const { parser } = webpack.javascript.syntax;
		const processor = new SourceProcessor(javascriptLanguage).use(
			[parser.NodeType.Identifier],
			(path) => {
				if (path.name() === "draw") path.replaceWith("paint");
			}
		);
		expect(
			processor.processSync(fixture("javascript", "beautify-document-layout"), {
				mode: "beautify",
				printWidth: 40
			}).code
		).toMatchSnapshot();
	});

	it("formats reconstructed HTML tags on the first print", () => {
		const processor = new webpack.SourceProcessor(webpack.html.language);
		const options = { mode: /** @type {const} */ ("beautify"), printWidth: 25 };
		const printed = processor.processSync(
			fixture("html", "beautify-reconstructed-tags"),
			options
		).code;
		expect(processor.processSync(printed, options).code).toBe(printed);
	});

	it("preserves unquoted HTML values before self-closing delimiters", () => {
		const processor = new webpack.SourceProcessor(webpack.html.language);
		const source = fixture("html", "beautify-unquoted-self-closing");
		const minified = processor.processSync(source, { mode: "minify" }).code;
		for (const printWidth of [10, 120]) {
			const options = { mode: /** @type {const} */ ("beautify"), printWidth };
			const printed = processor.processSync(source, options).code;
			expect(processor.processSync(printed, { mode: "minify" }).code).toBe(
				minified
			);
			expect(processor.processSync(printed, options).code).toBe(printed);
		}
	});

	it("keeps inline JavaScript comments stable when groups wrap", () => {
		const processor = new webpack.SourceProcessor(webpack.javascript.language);
		const source = fixture("javascript", "beautify-inline-comments");
		for (const printWidth of [40, 80, 120]) {
			const options = {
				mode: /** @type {const} */ ("beautify"),
				format: { comments: /** @type {const} */ ("some") },
				printWidth
			};
			const printed = processor.processSync(source, options).code;
			expect(printed).toContain("/*! react */");
			expect(processor.processSync(printed, options).code).toBe(printed);
		}
	});

	it("keeps JavaScript comments before empty statements stable", () => {
		const processor = new webpack.SourceProcessor(webpack.javascript.language);
		const source = fixture(
			"javascript",
			"javascript-minifier-printing-a-syntax-tree-should-print-each-source-with-names-53"
		);
		const options = {
			mode: /** @type {const} */ ("beautify"),
			sourceType: /** @type {const} */ ("script"),
			compress: /** @type {const} */ (false),
			mangle: /** @type {const} */ (false),
			format: { beautify: true }
		};
		const printed = processor.processSync(source, options).code;
		expect(processor.processSync(printed, options).code).toBe(printed);
	});
});
