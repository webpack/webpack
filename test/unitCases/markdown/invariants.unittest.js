"use strict";

const fs = require("fs");
const path = require("path");

const { markdown } = require("webpack");
const { SourceProcessor, parser } = markdown.syntax;
const {
	invariantFindings,
	unexplainedScaling
} = require("../../helpers/syntaxInvariants");
const { invariantsFor } = require("../../helpers/syntaxInvariants/markdown");
const { purityRelation } = require("../../helpers/syntaxInvariants/relations");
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
	unlessOverflow,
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
	Processor: SourceProcessor,
	enums: parser,
	minimizer: "",
	load: () => {
		throw new Error("markdown has no minifier yet");
	},
	asset: "index.md"
};

describe("Markdown syntax — invariants", () => {
	afterAll(saveFixtureSnapshots);
	const all = fixtures("markdown").map((entry) => {
		const file = path.join(entry.dir, "compare.json");
		const parseOptions =
			/** @type {import("../../../lib/markdown/syntax-parser").MarkdownParseOptions} */ (
				fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {}
			);
		return { ...entry, parseOptions };
	});

	for (const entry of all) {
		const { name, dir, source, options, parses, expected, parseOptions } =
			entry;
		const syntax = invariantsFor(parseOptions);
		describe(name, () => {
			it("holds its invariants", () => {
				expect(
					unexplained(
						invariantFindings(syntax, [[name, source]]),
						expected.filter((one) => one.relation !== "reference"),
						source
					)
				).toEqual([]);
			});
			if (entry.sized !== undefined) {
				it("does work in proportion to its size", () => {
					const left = unexplainedScaling(() => {
						/** @type {typeof invariantsFor | undefined} */
						let fresh;
						jest.isolateModules(() => {
							fresh =
								require("../../helpers/syntaxInvariants/markdown").invariantsFor;
						});
						return /** @type {typeof invariantsFor} */ (fresh)(parseOptions);
					}, [entry]);
					if (left !== null) expect(left).toEqual([]);
				});
			}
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
						new SourceProcessor().process(source, given)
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
				const code = new SourceProcessor().process(source, {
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
	it("reads each fixture alike between all the others", () => {
		const { reports } = purityRelation(
			all.map(({ name, source, parseOptions }) => ({
				what: name,
				digest: () =>
					unlessOverflow(() => invariantsFor(parseOptions).digest(source))
			}))
		);
		expect(reports).toEqual([]);
	});
});
