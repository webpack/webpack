"use strict";

const {
	SourceProcessor,
	compressionPlugin,
	parser
} = require("../../../lib/html/syntax");
const {
	declaresUtf8,
	decodeEntities,
	parseCssUrls,
	parseHtml,
	parseMsapplicationTask,
	parseSrc,
	parseSrcset,
	sheetClosing
} = require("../../../lib/html/syntax-parser");
const {
	OVERFLOW,
	answerCalls,
	answerOf,
	declaresPrint,
	fixtures,
	markupTokenLine,
	printFixture,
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
const { currentPart, isInPart } = require("../../helpers/testParts");
const {
	invariantFindings,
	unexplainedScaling
} = require("../../helpers/syntaxInvariants");
const { renderBehavior } = require("../../helpers/syntaxInvariants/behavior");
const {
	numberingRelation,
	purityRelation
} = require("../../helpers/syntaxInvariants/relations");
const syntax = require("../../helpers/syntaxInvariants/html");

/** @typedef {import("../../../lib/html/syntax-parser").HtmlTokenCallbacks} HtmlTokenCallbacks */
/** @typedef {import("../../helpers/fixture").ParseEntry} ParseEntry */
/** @typedef {import("../../helpers/fixture").Printers} Printers */
/** @typedef {import("../../helpers/syntaxInvariants/relations").Report} Report */

/** @type {Record<number, string>} */
const QUOTE_TEXT = {
	[parser.Quote.None]: "",
	[parser.Quote.Double]: '"',
	[parser.Quote.Single]: "'"
};

/**
 * The HTML token line (`markupTokenLine`).
 * @param {string} source a document
 * @param {HtmlTokenCallbacks=} options what else the tokenizer is given, such as `fragmentContext`
 * @param {number=} pos where it starts reading
 * @param {("every open tag" | "the first open tag")=} skipsAfter the open tags read on from one past their end
 * @returns {string} the token line
 */
const tokenLine = (source, options, pos = 0, skipsAfter = undefined) =>
	markupTokenLine(source, {
		tokenize: parser.tokenize,
		quotes: QUOTE_TEXT,
		options,
		pos,
		skipsAfter
	});

/**
 * @template T
 * @param {(input: string) => T} read an attribute-value parser
 * @returns {ParseEntry} the entry, which reads the whole fixture as the value
 */
const valueEntry = (read) => ({
	read: (source) => [["answer", answerOf(() => JSON.stringify(read(source)))]]
});

/**
 * The public entry points a fixture's `parse.json` may name, the document
 * parse first.
 * @type {Record<string, ParseEntry>}
 */
const ENTRIES = {
	parseHtml: {
		positions: true,
		read: (source, options, log, { pos }) => {
			/** @type {string[]} */
			const errors = [];
			const document = parseHtml(source, pos, {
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
	// The tree builder's two questions are JSON booleans, each one's answer;
	// under `visit` each is asked through a recorder answering it, or false.
	tokenize: {
		records: true,
		positions: true,
		read: (source, options, log, { pos }) => {
			const { isForeign, vetoesContentMode, skipsAfter, ...rest } = options;
			/** @type {HtmlTokenCallbacks} */
			const given = rest;
			if (log !== undefined || isForeign !== undefined) {
				given.isForeign = () => {
					const answer = isForeign === true;
					if (log !== undefined) log.push(`isForeign=${answer}`);
					return answer;
				};
			}
			if (log !== undefined || vetoesContentMode !== undefined) {
				given.vetoesContentMode = (name) => {
					const answer = vetoesContentMode === true;
					if (log !== undefined)
						log.push(`vetoesContentMode(${name})=${answer}`);
					return answer;
				};
			}
			return [
				[
					"tokens",
					tokenLine(
						source,
						given,
						pos,
						/** @type {("every open tag" | "the first open tag") | undefined} */ (
							skipsAfter
						)
					)
				]
			];
		}
	},
	declaresUtf8: valueEntry(declaresUtf8),
	decodeEntities: {
		read: (source, options) => [
			[
				"answer",
				answerOf(() =>
					JSON.stringify(
						decodeEntities(source, options.isAttribute === true, true)
					)
				)
			]
		]
	},
	sheetClosing: valueEntry(sheetClosing),
	parseSrcset: valueEntry(parseSrcset),
	parseSrc: valueEntry(parseSrc),
	parseCssUrls: valueEntry(parseCssUrls),
	parseMsapplicationTask: valueEntry(parseMsapplicationTask)
};

/** A processor that compresses what it minifies, as `htmlMinify` and `xmlMinify` do. */
class CompressingSourceProcessor extends SourceProcessor {
	constructor() {
		super();
		this.use(compressionPlugin);
	}
}

/**
 * The printers a print set's `print` may name.
 * @type {Printers}
 */
const PRINTERS = {
	Processor: CompressingSourceProcessor,
	enums: parser,
	minimizer: "htmlMinify",
	load: () => require("../../../lib/html/html-minify"),
	asset: "index.html"
};

/**
 * @returns {import("../../helpers/fixture").FixtureProcessor} a fresh processor, as `printFixture` calls it
 */
const processorOf = () => {
	const processor = new CompressingSourceProcessor();
	return {
		print: (source, options) => processor.process(source, options),
		keep: (source, options) => processor.process(source, options),
		reprint: (tree, options) => processor.process(tree, options)
	};
};

// Every input the HTML tests read is a fixture, and each one is read, printed
// and held to the parser's and printer's own relations; a new fixture needs no
// code.
describe("HTML syntax — invariants", () => {
	afterAll(saveFixtureSnapshots);
	const all = fixtures("html");
	// Launched by the first marked set only, so a run marking none opens none.
	const renders = renderBehavior("html");

	afterAll(() => renders.close());

	for (const {
		name,
		dir,
		source,
		options,
		behavior,
		parses,
		calls,
		expected
	} of all) {
		if (!isInPart(name)) continue;
		describe(name, () => {
			it("tokenizes", () => {
				snapshotEntries(dir, [
					["tokens", snapshotOf(source, tokenLine(source))]
				]);
			});

			it("numbers every node once, alike in every run", () => {
				const reports = unlessOverflow(() =>
					numberingRelation({
						walk: (types, visit, given) => {
							new SourceProcessor().use(types, visit).process(source, given);
						},
						print: (types, visit, given) => {
							new SourceProcessor().use(types, visit).process(source, given);
						},
						types: parser.NodeType,
						walks: [{}]
					})
				);
				if (reports !== OVERFLOW) expect(reports).toEqual([]);
			});

			it("parses", () => {
				/** @type {string[]} */
				const errors = [];
				const document = parseHtml(source, 0, {
					parseError: (input, code, start, end, severity) => {
						errors.push(tokenText(severity, [start, end], `:${code}`));
					}
				});
				snapshotEntries(dir, [
					[
						"tree",
						snapshotOfPieces(source, (write) => {
							writeSyntaxTree(parser, [document], write);
						})
					],
					["errors", snapshotOf(source, errors.join(" "))]
				]);
			});

			it.each(options.map((one) => [JSON.stringify(one), one]))(
				"prints %s",
				async (_title, one) => {
					if (declaresPrint(one)) {
						snapshotEntries(dir, await readPrint(PRINTERS, dir, source, one));
						return;
					}
					const print = printFixture(processorOf, source, one);
					const code = print.code();
					snapshotEntries(dir, [
						["code", snapshotOf(source, snapshotText(code))],
						[
							"offers",
							print.log === undefined
								? ""
								: snapshotOf(source, print.log.join(" "))
						]
					]);
					// A kept tree owes the print its source has.
					expect(print.kept).toBe(print.direct);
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

			if (Object.keys(calls).length > 0) {
				it("answers its calls", () => {
					const { answered, owed } = answerCalls(calls, [parser]);
					expect(answered).toEqual(owed);
				});
			}

			// Opt-in, as each set renders the page twice per width in a browser. One
			// test answers every marked set, so an entry naming one set is not stale
			// for the others.
			if (behavior.length > 0) {
				it("renders as its source when printed", async () => {
					/** @type {{ preset: string, report: Report }[]} */
					const findings = [];
					for (const one of behavior) {
						const { code } = /** @type {{ code: string }} */ (
							new CompressingSourceProcessor().process(
								source,
								printOptions(one).options
							)
						);
						const reports = await renders.difference(source, code);
						// A marked source past the budget would hold nothing.
						expect(reports).not.toBeNull();
						for (const report of /** @type {Report[]} */ (reports)) {
							findings.push({ preset: JSON.stringify(one), report });
						}
					}
					expect(
						unexplained(
							findings,
							expected.filter((entry) => entry.relation === "behavior"),
							source
						)
					).toEqual([]);
				}, 60000);
			}

			it("holds its invariants", () => {
				const skipped = unlessOverflow(() => syntax.skipReports(source));
				expect(
					unexplained(
						[
							...invariantFindings(syntax, [[name, source]]),
							...(Array.isArray(skipped) ? skipped : []).map((report) => ({
								label: name,
								preset: "parse",
								report
							}))
						],
						// A fixture marking no set answers no `behavior` entry, so its
						// entries are stale here.
						behavior.length > 0
							? expected.filter((entry) => entry.relation !== "behavior")
							: expected,
						source
					)
				).toEqual([]);
			});
		});
	}

	if (currentPart()[0] === 1) {
		// Every fixture is read once before any is read again, so state one parse
		// leaves behind shows as a different answer for the next.
		it("reads each fixture alike between all the others", () => {
			const { reports } = purityRelation(
				all.map(({ name, source }) => ({
					what: name,
					digest: () => unlessOverflow(() => syntax.digest(source))
				}))
			);
			expect(reports.map((report) => report.repro)).toEqual([]);
		});

		// Only code compiled once counting starts is counted, so the fixtures a
		// `source(n)` builds are minified by a copy of the syntax loaded for them.
		it("does work in proportion to each fixture's size", () => {
			/** @type {string[] | null} */
			let left = [];
			// Around the prints as well: what they load late has to be of this copy.
			jest.isolateModules(() => {
				left = unexplainedScaling(
					() => require("../../helpers/syntaxInvariants/html"),
					all
				);
			});
			// A runtime without V8's inspector has nothing to count with.
			if (left !== null) expect(left).toEqual([]);
		});
	}
});
