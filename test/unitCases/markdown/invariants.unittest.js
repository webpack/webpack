"use strict";

const fs = require("fs");
const path = require("path");

const { markdown } = require("webpack");
const { SourceProcessor } = require("webpack");
const markdownLanguage = markdown.language;
const { parser } = markdown.syntax;
const {
	toMdast,
	mdastEqual,
	mdastFirstDiff
} = require("../../helpers/markdownMdast");
const { parseMarkdown, tokenize } = parser;
const {
	declaresPrint,
	fixtures,
	printOptions,
	readPrint,
	readRun,
	saveFixtureSnapshots,
	snapshotEntries,
	snapshotOf,
	snapshotOfPieces,
	snapshotText,
	syntaxTreeText,
	tokenText,
	unexplained,
	writeSyntaxTree
} = require("../../helpers/fixture");

/** @typedef {import("../../../lib/markdown/syntax-tokenizer").MarkdownTokenCallbacks} MarkdownTokenCallbacks */
/** @typedef {import("../../helpers/fixture").ParseEntry} ParseEntry */
/** @typedef {import("../../helpers/fixture").Printers} Printers */

/**
 * The markdown token line: micromark-shaped enter/exit events.
 * @param {string} source a document
 * @param {MarkdownTokenCallbacks=} options extra callbacks
 * @param {number=} pos where it starts reading
 * @returns {string} the token line
 */
const tokenLine = (source, options, pos = 0) => {
	/** @type {string[]} */
	const out = [];
	const end = tokenize(source, pos, {
		...options,
		enter: (input, type, start, end) => {
			out.push(tokenText(`enter:${parser.TOKEN_NAME.get(type)}`, [start, end]));
			if (options && options.enter) options.enter(input, type, start, end);
		},
		exit: (input, type, start, end) => {
			out.push(tokenText(`exit:${parser.TOKEN_NAME.get(type)}`, [start, end]));
			if (options && options.exit) options.exit(input, type, start, end);
		},
		parseError: (input, code, start, end, severity) => {
			out.push(tokenText(severity, [start, end], `:${code}`));
			if (options && options.parseError) {
				options.parseError(input, code, start, end, severity);
			}
		}
	});
	out.push(`end=${end}`);
	return out.join(" ");
};

/**
 * @type {Record<string, ParseEntry>}
 */
const ENTRIES = {
	parseMarkdown: {
		positions: true,
		read: (source, options, log, { pos }) => {
			/** @type {string[]} */
			const errors = [];
			const document = parseMarkdown(source, pos, {
				...options,
				parseError: (input, code, start, end, severity) => {
					errors.push(tokenText(severity, [start, end], `:${code}`));
				}
			});
			return [
				["tree", syntaxTreeText(parser, [document])],
				["errors", errors.join(" ")]
			];
		}
	},
	tokenize: {
		records: true,
		positions: true,
		read: (source, options, log, { pos }) => [
			["tokens", tokenLine(source, options, pos)]
		]
	}
};

/**
 * @type {Printers}
 */
const PRINTERS = {
	createProcessor: () => new SourceProcessor(markdownLanguage),
	enums: parser,
	minimizer: "",
	load: () => {
		throw new Error("markdown has no minifier yet");
	},
	asset: "index.md"
};

describe("Markdown syntax — invariants", () => {
	afterAll(saveFixtureSnapshots);
	const all = fixtures("markdown");

	for (const { name, dir, source, options, parses, expected } of all) {
		describe(name, () => {
			it("preserves semantics when printed", () => {
				const file = path.join(dir, "compare.json");
				const options =
					/** @type {import("../../../lib/markdown/syntax-parser").MarkdownParseOptions} */ (
						fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {}
					);
				const before = toMdast(source, options);
				const { code } = new SourceProcessor(markdownLanguage).processSync(
					source,
					{
						...options,
						mode: "beautify"
					}
				);
				const after = toMdast(code, options);
				const difference = mdastEqual(before, after)
					? null
					: mdastFirstDiff(before, after);
				expect(
					unexplained(
						difference === null
							? []
							: [
									{
										preset: "beautify",
										report: {
											relation: "meaning",
											what: "printed Markdown changes its semantic tree",
											repro: difference
										}
									}
								],
						expected.filter((entry) => entry.relation !== "reference"),
						source
					)
				).toEqual([]);
			});
			it("tokenizes", () => {
				snapshotEntries(dir, [
					["tokens", snapshotOf(source, tokenLine(source))]
				]);
			});

			it("parses", () => {
				const document = parseMarkdown(source);
				snapshotEntries(dir, [
					[
						"tree",
						snapshotOfPieces(source, (write) => {
							writeSyntaxTree(parser, [document], write);
						})
					]
				]);
			});

			it.each(options.map((one) => [JSON.stringify(one), one]))(
				"prints %s",
				async (_title, one) => {
					if (declaresPrint(one)) {
						snapshotEntries(dir, await readPrint(PRINTERS, dir, source, one));
						return;
					}
					const { options: given, log } = printOptions(one);
					const { code } = /** @type {{ code: string }} */ (
						new SourceProcessor(markdownLanguage).processSync(source, given)
					);
					snapshotEntries(dir, [
						["code", snapshotOf(source, snapshotText(code))],
						[
							"offers",
							log === undefined ? "" : snapshotOf(source, log.join(" "))
						]
					]);
				}
			);

			it('prints {"mode":"copy"}', () => {
				const code = new SourceProcessor(markdownLanguage).processSync(source, {
					mode: "copy"
				}).code;
				snapshotEntries(dir, [
					["code", snapshotOf(source, snapshotText(code))]
				]);
			});

			for (const run of parses) {
				it(`parses ${JSON.stringify(run)}`, () => {
					snapshotEntries(dir, readRun(ENTRIES, source, run));
				});
			}
		});
	}
});
