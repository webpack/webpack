"use strict";

const { markdown } = require("webpack");
const { fixture } = require("../../helpers/fixture");

const { parser, SourceProcessor } = markdown.syntax;
const { NodeType } = parser;
// Source declarations include the internal state asserted by these tests.
const Parser =
	/** @type {typeof import("../../../lib/markdown/syntax-parser").Parser} */ (
		parser.Parser
	);
const Tokenizer =
	/** @type {typeof import("../../../lib/markdown/syntax-parser").Tokenizer} */ (
		parser.Tokenizer
	);

/** @typedef {import("../../../lib/markdown/syntax-parser").MarkdownProcessOptions} MarkdownProcessOptions */

/**
 * @returns {string} a fixture prefix ending inside an unclosed code fence
 */
const unclosedSource = () => {
	const source = fixture(
		"markdown",
		"atx-heading-paragraph-emphasis-and-fenced-code"
	);
	return source.slice(0, source.lastIndexOf("```"));
};

/**
 * @param {string} source Markdown source
 * @param {MarkdownProcessOptions["parseError"]=} parseError parse problem callback
 * @returns {string[]} parsed text values
 */
const readText = (source, parseError = () => {}) => {
	/** @type {string[]} */
	const values = [];
	new SourceProcessor()
		.use({
			[NodeType.Text](path) {
				const value = path.value();
				if (typeof value !== "string") {
					throw new Error("Expected a Markdown text value");
				}
				values.push(value);
			}
		})
		.process(source, { dialect: "gfm", parseError });
	return values;
};

describe("Markdown parser instance", () => {
	it.each([false, true])(
		"keeps deferred inlines across a nested error callback (throws: %s)",
		(throws) => {
			const source = unclosedSource();
			const nested = fixture("markdown", "nested-token-lists");
			const expected = readText(source);
			const failure = new Error("nested visitor failed");
			let callbacks = 0;
			const actual = readText(source, (_input, code) => {
				expect(code).toBe("unclosed-code-fence");
				callbacks++;
				const processor = new SourceProcessor().use({
					[NodeType.Text]() {
						if (throws) throw failure;
					}
				});
				if (throws) {
					expect(() => processor.process(nested)).toThrow(failure);
				} else {
					processor.process(nested);
				}
			});
			expect(callbacks).toBe(1);
			expect(expected.length).toBeGreaterThan(0);
			expect(actual).toEqual(expected);
		}
	);

	it("inherits the tokenizer and uses its reset for semantic parsing", () => {
		const source = unclosedSource();
		const nested = fixture("markdown", "nested-token-lists");
		const reset = Tokenizer.prototype.reset;
		/** @type {InstanceType<typeof Parser>[]} */
		const owners = [];
		const spy = jest.spyOn(Tokenizer.prototype, "reset").mockImplementation(
			/**
			 * @this {InstanceType<typeof Tokenizer>}
			 * @param {string} input source
			 * @param {number=} pos start offset
			 * @returns {InstanceType<typeof Tokenizer>} the reset tokenizer
			 */
			function resetForTest(input, pos) {
				const result = reset.call(this, input, pos);
				if (!(this instanceof Parser)) {
					throw new Error("Expected the active semantic parser");
				}
				owners.push(this);
				return result;
			}
		);
		try {
			expect(new Parser()).toBeInstanceOf(Tokenizer);
			let checked = false;
			parser.parseMarkdown(source, 7, {
				parseError: () => {
					const active = owners[owners.length - 1];
					expect(active).toBeInstanceOf(Parser);
					expect(active._source).toBe(source);
					expect(active._lines.length).toBeGreaterThan(0);
					expect(active._lineIndex).toBeGreaterThan(0);
					checked = true;
				}
			});
			expect(checked).toBe(true);
			expect(spy).toHaveBeenNthCalledWith(1, source, 7);
			readText(nested);
			expect(spy).toHaveBeenNthCalledWith(2, nested, 0);
			const failure = new Error("parse callback failed");
			expect(() =>
				parser.parseMarkdown(source, 0, {
					parseError: () => {
						throw failure;
					}
				})
			).toThrow(failure);
			for (const owner of owners) {
				expect(owner._source).toBe("");
				expect(owner._lines).toEqual([]);
				expect(owner._lineIndex).toBe(0);
				expect(owner._deferredInlines).toEqual([]);
			}
		} finally {
			spy.mockRestore();
		}
	});

	it("cleans up a failed parse and preserves direct callback entry guards", () => {
		const source = unclosedSource();
		const other = fixture("markdown", "nested-token-lists");
		const processor = new SourceProcessor();
		const { tree: kept } = processor.process(other, { tree: true });
		if (kept === undefined) throw new Error("Expected a kept tree");
		const failure = new Error("parse callback failed");
		let callbacks = 0;
		expect(() =>
			parser.parseMarkdown(source, 0, {
				parseError: () => {
					callbacks++;
					for (const call of [
						() => parser.parseMarkdown(other),
						() => parser.takeParsedTree(),
						() => parser.readParsedTree(kept),
						() => processor.process(other)
					]) {
						expect(call).toThrow(/parse's callback/);
					}
					throw failure;
				}
			})
		).toThrow(failure);
		expect(callbacks).toBe(1);
		parser.parseMarkdown(other);
		expect(readText(other).length).toBeGreaterThan(0);
		processor.process(kept);
	});
});
