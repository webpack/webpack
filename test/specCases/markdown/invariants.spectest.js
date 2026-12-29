"use strict";

const fs = require("fs");
const path = require("path");

const { markdown } = require("webpack");

const {
	OVERFLOW,
	answerCalls,
	declaresPrint,
	fixtures,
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
const { mdastEqual, toMdast } = require("../../helpers/markdownMdast");
const { loadMarkdownReference } = require("../../helpers/markdownReference");
const {
	invariantFindings,
	unexplainedScaling
} = require("../../helpers/syntaxInvariants");
const { renderBehavior } = require("../../helpers/syntaxInvariants/behavior");
const { invariantsFor } = require("../../helpers/syntaxInvariants/markdown");
const {
	numberingRelation,
	purityRelation
} = require("../../helpers/syntaxInvariants/relations");
const { currentPart, isInPart } = require("../../helpers/testParts");

const { SourceProcessor, parser } = markdown.syntax;
const { parseMarkdown, tokenize } = parser;

/** @import { MarkdownTokenCallbacks } from "../../../lib/markdown/syntax-tokenizer.js" */
/** @import { ParseEntry, Printers } from "../../helpers/fixture.js" */
/** @import { Report } from "../../helpers/syntaxInvariants/relations.js" */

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

/**
 * @returns {import("../../helpers/fixture").FixtureProcessor} a fresh processor, as `printFixture` calls it
 */
const processorOf = () => {
	const processor = new SourceProcessor();
	return {
		print: (source, options) => processor.process(source, options),
		keep: (source, options) => processor.process(source, options),
		reprint: (tree, options) => processor.process(tree, options)
	};
};

// The reference renderer is ESM and needs a modern Node VM module loader.
const rendersReference =
	Number(process.versions.node.split(".", 1)[0]) >= 22 &&
	process.versions.bun === undefined &&
	process.versions.deno === undefined;

describe("Markdown syntax — invariants", () => {
	const all = fixtures("markdown").map((entry) => {
		const file = path.join(entry.dir, "compare.json");
		const parseOptions =
			/** @type {import("../../../lib/markdown/syntax-parser").MarkdownParseOptions} */ (
				fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {}
			);
		return { ...entry, parseOptions };
	});
	// Launched by the first marked set whose HTML differs, so most runs open none.
	const renders = renderBehavior("html");
	/** @type {Awaited<ReturnType<typeof loadMarkdownReference>>} */
	let loadedReference;
	/** @returns {Awaited<ReturnType<typeof loadMarkdownReference>>} the reference parser and renderer, once loaded */
	const referenceNow = () => loadedReference;

	beforeAll(async () => {
		if (rendersReference) {
			loadedReference = await loadMarkdownReference();
		}
	});

	afterAll(async () => {
		try {
			saveFixtureSnapshots();
		} finally {
			await renders.close();
		}
	});

	for (const entry of all) {
		if (!isInPart(entry.name)) continue;
		const {
			name,
			dir,
			source,
			options,
			behavior,
			parses,
			expected,
			parseOptions
		} = entry;
		const syntax = invariantsFor(parseOptions);

		describe(name, () => {
			it("holds its invariants", () => {
				// A fixture marking no set answers no `behavior` entry, so it is stale here.
				expect(
					unexplained(
						invariantFindings(syntax, [[name, source]]),
						expected.filter(
							(one) =>
								one.relation !== "reference" &&
								(behavior.length === 0 || one.relation !== "behavior")
						),
						source
					)
				).toEqual([]);
			});

			// What it parses to is another parser's to say, for its source and prints.
			if (rendersReference) {
				it("means to the reference parser what it parses to", () => {
					const { compare, parserDifference } = referenceNow();
					const actual = toMdast(source, parseOptions);
					const parted = parserDifference(source, actual, parseOptions);
					expect(
						unexplained(
							parted === null
								? []
								: [
										{
											preset: "reference",
											report: {
												relation: "reference",
												what: "parses otherwise",
												repro: parted
											}
										}
									],
							expected.filter((one) => one.relation === "reference"),
							source
						)
					).toEqual([]);
					const before = compare(source, actual, parseOptions);
					for (const { name: mode, minify } of syntax.printers(source)) {
						const code = minify(source);
						const after = compare(code, actual, parseOptions);
						// Where commonmark.js renders both alike, micromark deviates, as it
						// does where its own reading of the source is the one unconfirmed.
						if (
							after.html !== before.html &&
							(referenceNow().rendersAlike(source, code, parseOptions) ||
								(parted !== null &&
									referenceNow().confirms(source, actual, parseOptions) &&
									referenceNow().confirms(code, actual, parseOptions)))
						) {
							continue;
						}
						expect([mode, after.html]).toEqual([mode, before.html]);
						// A copy changes nothing its rendered HTML would not show.
						if (mode === "beautify") {
							expect(mdastEqual(after.tree, before.tree)).toBe(true);
						}
					}
				});
			}
			// Markdown runs as the HTML it renders to: the reference renders the source
			// and each print, and only HTML that differs is laid out in a browser, so
			// whitespace HTML collapses passes and a changed structure or text fails.
			if (rendersReference && behavior.length > 0) {
				it("renders as its source when printed", async () => {
					const { renderProfile, canonicalHtml } = referenceNow();
					/** @type {{ preset: string, report: Report }[]} */
					const findings = [];
					for (const one of behavior) {
						const given = printOptions(one).options;
						const { code } = /** @type {{ code: string }} */ (
							new SourceProcessor().process(source, given)
						);
						// Rendered as the print set reads it, not as `compare.json` does.
						const read =
							/** @type {import("../../../lib/markdown/syntax-parser").MarkdownParseOptions} */ ({
								dialect: given.dialect,
								frontmatter: given.frontmatter
							});
						const before = renderProfile(source, read);
						const after = renderProfile(code, read);
						if (canonicalHtml(after) === canonicalHtml(before)) continue;
						const reports = await renders.difference(before, after);
						// A marked source past the budget would hold nothing.
						expect(reports).not.toBeNull();
						for (const report of /** @type {Report[]} */ (reports)) {
							findings.push({ preset: JSON.stringify(one), report });
						}
					}
					expect(
						unexplained(
							findings,
							expected.filter((one) => one.relation === "behavior"),
							source
						)
					).toEqual([]);
				}, 60000);
			}
			if (entry.sized !== undefined) {
				it.each(["print", "tokenize"])(
					"does work in proportion to its size (%s)",
					(work) => {
						const left = unexplainedScaling(() => {
							/** @type {typeof invariantsFor | undefined} */
							let fresh;
							/** @type {typeof parser | undefined} */
							let own;
							jest.isolateModules(() => {
								fresh =
									require("../../helpers/syntaxInvariants/markdown").invariantsFor;
								own = require("webpack").markdown.syntax.parser;
							});
							const syntaxOf = /** @type {typeof invariantsFor} */ (fresh);
							const loaded = syntaxOf(parseOptions);
							if (work === "print") return loaded;
							const { tokenize } = /** @type {typeof parser} */ (own);
							// No print reads the tokens, so they are counted on their own.
							return {
								...loaded,
								printers: (input) => [
									{
										...loaded.printers(input)[0],
										name: "tokenize",
										minify: (text) =>
											String(tokenize(text, 0, { enter: () => {} }))
									}
								]
							};
						}, [entry]);
						if (left !== null) expect(left).toEqual([]);
					}
				);
			}
			const { calls } = entry;
			if (Object.keys(calls).length > 0) {
				it("answers its calls", () => {
					const { answered, owed } = answerCalls(calls, [
						parser,
						require("../../../lib/markdown/decode-entities")
					]);
					expect(answered).toEqual(owed);
				});
			}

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
		});
	}
	if (currentPart()[0] === 1) {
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
	}
});
