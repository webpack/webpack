"use strict";

const {
	SourceProcessor,
	compressionPlugin,
	parser
} = require("../../../lib/html/syntax");
const {
	decodeXmlEntities,
	parseHtml
} = require("../../../lib/html/syntax-parser");
const {
	OVERFLOW,
	answerCalls,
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
	snapshotText,
	syntaxTreeText,
	tokenText,
	unexplained,
	unlessOverflow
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
const syntax = require("../../helpers/syntaxInvariants/xml");

/** @typedef {import("../../../lib/html/syntax-parser").ParseErrorSeverity} ParseErrorSeverity */
/** @typedef {import("../../helpers/fixture").ParseEntry} ParseEntry */
/** @typedef {import("../../helpers/fixture").Printers} Printers */
/** @typedef {import("../../helpers/fixture").PrintSet} PrintSet */
/** @typedef {import("../../helpers/syntaxInvariants/relations").Report} Report */

/** @type {Record<number, string>} */
const QUOTE_TEXT = {
	[parser.Quote.None]: "",
	[parser.Quote.Double]: '"',
	[parser.Quote.Single]: "'"
};

/**
 * The XML token line (`markupTokenLine`).
 * @param {string} source a document
 * @param {number=} pos where it starts reading
 * @param {string[]=} log receives each call's kind and text
 * @returns {string} the token line
 */
const tokenLine = (source, pos = 0, log = undefined) =>
	markupTokenLine(source, {
		tokenize: parser.tokenizeXml,
		quotes: QUOTE_TEXT,
		pos,
		log
	});

/**
 * The public entry points a fixture's `parse.json` may name, the document
 * parse first, each reading XML; `tokenizeXml` under `visit` logs the text
 * each of its callbacks is handed.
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
				xml: true,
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
	decodeXmlEntities: {
		read: (source) => [["answer", JSON.stringify(decodeXmlEntities(source))]]
	},
	tokenizeXml: {
		records: true,
		positions: true,
		read: (source, options, log, { pos }) => [
			["tokens", tokenLine(source, pos, log)]
		]
	}
};

/**
 * A print set as the printer takes it: XML unless the set says `xml` itself.
 * @param {PrintSet} set the set as its `options.json` holds it
 * @returns {PrintSet} the set with `xml` defaulted
 */
const withXml = (set) => ({ xml: true, ...set });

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
	minimizer: "xmlMinify",
	load: () => require("../../../lib/html/xml-minify"),
	asset: "index.xml"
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

// Every input the XML tests read is a fixture, and each one is read, printed
// and held to the parser's and printer's own relations; a new fixture needs no
// code.
describe("XML syntax — invariants", () => {
	afterAll(saveFixtureSnapshots);
	const all = fixtures("xml");
	// Launched by the first marked set only, so a run marking none opens none.
	const renders = renderBehavior("xml");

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
							new SourceProcessor()
								.use(types, visit)
								.process(source, { ...given, xml: true });
						},
						print: (types, visit, given) => {
							new SourceProcessor()
								.use(types, visit)
								.process(source, { ...given, xml: true });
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
					xml: true,
					parseError: (input, code, start, end, severity) => {
						errors.push(tokenText(severity, [start, end], `:${code}`));
					}
				});
				snapshotEntries(dir, [
					["tree", snapshotOf(source, syntaxTreeText(parser, [document]))],
					["errors", snapshotOf(source, errors.join(" "))]
				]);
			});

			it.each(options.map((one) => [JSON.stringify(one), one]))(
				"prints %s",
				async (_title, one) => {
					const set = withXml(one);
					if (declaresPrint(set)) {
						snapshotEntries(dir, await readPrint(PRINTERS, dir, source, set));
						return;
					}
					const print = printFixture(processorOf, source, set);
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
					mode: "copy",
					xml: true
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

			// Opt-in, as each set draws the document twice in a browser. One test
			// answers every marked set, so an entry naming one set is not stale for
			// the others.
			if (behavior.length > 0) {
				it("draws as its source when printed", async () => {
					/** @type {{ preset: string, report: Report }[]} */
					const findings = [];
					for (const one of behavior) {
						const { code } = /** @type {{ code: string }} */ (
							new CompressingSourceProcessor().process(
								source,
								printOptions(withXml(one)).options
							)
						);
						const reports = await renders.difference(source, code);
						// A marked source past the budget, or no SVG, would hold nothing.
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
				expect(
					unexplained(
						invariantFindings(syntax, [[name, source]]),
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
					() => require("../../helpers/syntaxInvariants/xml"),
					all
				);
			});
			// A runtime without V8's inspector has nothing to count with.
			if (left !== null) expect(left).toEqual([]);
		});
	}
});
