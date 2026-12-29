"use strict";

const { isDeepStrictEqual } = require("util");
const vm = require("vm");
const { gzipSync } = require("zlib");
const { parser, scopes } = require("../../lib/javascript/syntax");
const JavascriptMinifier = require("./JavascriptMinifier");
const { ACORN_RELATION, acornFindings } = require("./acornAgreement");
const {
	INVARIANT_BUDGET,
	OVERFLOW,
	answerOf,
	commentText,
	declaresPrint,
	fixtures,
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
} = require("./fixture");
const { copyOf, parse, plain, treeColumns } = require("./javascriptParse");
const {
	SCOPE_RELATION,
	scopeFindings,
	scopesText
} = require("./scopeAgreement");
const supportsEslintScope = require("./supportsEslintScope");
const { invariantFindings, unexplainedScaling } = require("./syntaxInvariants");
const syntax = require("./syntaxInvariants/javascript");
const {
	numberingRelation,
	purityRelation
} = require("./syntaxInvariants/relations");
const { MAP_RELATION, mapReports } = require("./syntaxInvariants/sourceMaps");
const { currentPart, isInPart } = require("./testParts");

const { behaviorDifference } = syntax;

// What a marked set's print does once printed again, apart from `behavior`, so
// a known difference of one never answers for the other.
const SECOND_PRINT_RELATION = "behavior again";

/** @import { Report } from "./syntaxInvariants/relations.js" */
/** @import { FixtureEntry, FixtureOptions, ParseEntry, Printers, PrintOptionSet } from "./fixture.js" */
/** @import { EstreeSource, JavascriptParseOptions, ParserOptions, SyntaxTree, Token } from "../../lib/javascript/syntax-parser.js" */
/** @import { SourceMap } from "../../lib/util/SourceProcessor.js" */
/** @import { PlainData } from "./javascriptParse.js" */

/**
 * Whether this runtime's V8 refuses to compile a program as a script and as a
 * module, as an older one does syntax newer than it, so a run of it answers nothing.
 * @param {string} program the program
 * @returns {boolean} whether it is refused
 */
const refusedHere = (program) => {
	/**
	 * @param {() => vm.Script | vm.SourceTextModule} compile compiles the program
	 * @returns {boolean} whether it compiled
	 */
	const compiles = (compile) => {
		try {
			compile();
			return true;
		} catch (_err) {
			return false;
		}
	};
	return (
		!compiles(() => new vm.Script(program)) &&
		(typeof vm.SourceTextModule !== "function" ||
			!compiles(() => new vm.SourceTextModule(program)))
	);
};

/**
 * A tree as one line: each node's type and range, then its scalar fields and
 * its children by key, so a snapshot shows the shape without ESTree's bulk.
 * @param {PlainData} value a plain node, a list of them or a scalar
 * @returns {string} its text
 */
const treeText = (value) => {
	if (Array.isArray(value)) return `[${value.map(treeText).join(",")}]`;
	if (value === null || typeof value !== "object") return JSON.stringify(value);
	const node = value;
	if (typeof node.type !== "string") return JSON.stringify(node);
	/** @type {string[]} */
	const fields = [];
	for (const key of Object.keys(node)) {
		if (["type", "start", "end", "loc", "range"].includes(key)) continue;
		// A regexp's value is null where this Node.js can't build it; `regex` says it.
		if (key === "value" && node.regex !== undefined) continue;
		fields.push(`${key}=${treeText(node[key])}`);
	}
	return `${node.type}[${node.start},${node.end}](${fields.join(" ")})`;
};

/**
 * @param {Token["value"]} value a token's value
 * @returns {string} it as the token line holds it
 */
const valueText = (value) => {
	if (typeof value === "bigint") return `${value}n`;
	if (value !== null && typeof value === "object") {
		const { pattern, flags } =
			/** @type {{ pattern: string, flags: string }} */ (value);
		return `/${pattern}/${flags}`;
	}
	return JSON.stringify(value);
};

/**
 * A parse error as a snapshot holds it; running out of stack only as that,
 * as where it runs out is the engine's.
 * @param {string} severity its severity
 * @param {number} start where it starts
 * @param {number} end where it ends
 * @param {string} code its code
 * @returns {string} the entry
 */
const errorText = (severity, start, end, code) =>
	code === "not-enough-stack-space"
		? OVERFLOW
		: tokenText(severity, [start, end], `:${code}`);

/**
 * A comment as every language's token line holds it; `onComment` hands over
 * its text without the delimiters, which locates the text in the source.
 * @param {string} source what it was read from
 * @param {boolean} block whether it is a block comment
 * @param {string} text its text
 * @param {number} start where it starts
 * @param {number} end where it ends
 * @returns {string} the entry
 */
const jsCommentText = (source, block, text, start, end) =>
	block
		? commentText(source, start, end, start + 2, start + 2 + text.length)
		: commentText(source, start, end, end - text.length, end);

/**
 * Where a token's value sits inside its text, for the tokens whose value is a
 * part of it: a string's text between its quotes, a regular expression's
 * pattern, then its flags', and a private name's name after `#`.
 * @param {import("../../lib/javascript/syntax-tokenizer").TokenType} type its type
 * @param {Token["value"]} value its value
 * @param {number} start where it starts
 * @param {number} end where it ends
 * @returns {number[]} the value's offset pairs, or none
 */
const valueRange = (type, value, start, end) => {
	const { tokTypes } = parser;
	if (type === tokTypes.string) return [start + 1, end - 1];
	if (type === tokTypes.privateId) return [start + 1, end];
	if (type === tokTypes.regexp) {
		const { flags } = /** @type {{ flags: string }} */ (value);
		const flagsStart = end - flags.length;
		return flags === ""
			? [start + 1, flagsStart - 1]
			: [start + 1, flagsStart - 1, flagsStart, end];
	}
	return [];
};

/**
 * Every token and comment the public JavaScript tokenizer reads, in order, as
 * one line: each one's type label, range and its value's range, then its value
 * where that is not the text it spans, and the error that stops it, then where
 * reading stopped.
 * @see TESTING_DOCS.md#token-lines for what each pair and flag of a token line means
 * @param {string} source a script or a module
 * @param {Partial<ParserOptions>} options what it is read as, over the latest grammar with a hashbang allowed
 * @returns {string} the token line
 */
const tokenLine = (source, options) => {
	/** @type {string[]} */
	const out = [];
	const tokenizer = parser.Parser.tokenizer(source, {
		ecmaVersion: "latest",
		allowHashBang: true,
		...options,
		onComment: (block, text, start, end) => {
			out.push(jsCommentText(source, block, text, start, end));
		}
	});
	try {
		for (;;) {
			const token = tokenizer.getToken();
			const { type, value, start, end } = token;
			if (type === parser.tokTypes.eof) {
				out.push(`end=${end}`);
				break;
			}
			out.push(
				tokenText(
					type.label,
					[start, end, ...valueRange(type, value, start, end)],
					value === undefined || String(value) === source.slice(start, end)
						? ""
						: `=${valueText(value)}`
				)
			);
		}
	} catch (err) {
		const { message, pos, raisedAt } =
			/** @type {Error & { pos?: number, raisedAt?: number }} */ (err);
		if (pos === undefined || raisedAt === undefined) {
			out.push(`throws: ${message}`);
		} else {
			out.push(
				errorText(
					"error",
					pos,
					raisedAt,
					parser.parseErrorCode(message, source, pos, tokenizer.strict)
				)
			);
			out.push(`end=${pos}`);
		}
	}
	return out.join(" ");
};

const FIELDS = Object.values(parser.Field);

/**
 * @param {string} source a script or a module
 * @returns {"module" | "script"} the goal a build reads it under, a module where neither works
 */
const sourceTypeOf = (source) => {
	const goal = syntax.goalFor(source);
	return goal === null ? "module" : goal.sourceType;
};

/**
 * @param {string} source what the run reads
 * @param {Partial<ParserOptions>} options the run's options
 * @param {string[] | undefined} log where `visit` writes each comment and token read
 * @returns {Partial<ParserOptions>} them, with recorders for both where there is a log
 */
const recording = (source, options, log) =>
	log === undefined
		? options
		: {
				...options,
				onComment: (block, text, start, end) => {
					log.push(jsCommentText(source, block, text, start, end));
				},
				onToken: (token) => {
					log.push(`${token.type.label}[${token.start},${token.end}]`);
				}
			};

/**
 * Whether a program's tree holds each node once and after its children, and
 * the ESTree writer writes the same tree in one pass as in two.
 * @param {string} source a script or a module
 * @param {JavascriptParseOptions | null=} goal what it is read as, by default as a build reads it
 * @returns {string[]} what breaks either
 */
const treeFindings = (source, goal = syntax.goalFor(source)) => {
	if (goal === null) return [];
	/** @type {string[]} */
	const findings = [];
	const program = /** @type {number} */ (parser.parseProgram(source, 0, goal));
	const tree = /** @type {SyntaxTree} */ (parser.takeParsedTree());
	/** @type {Set<number>} */
	const children = new Set();
	for (let node = 1; node <= tree._nodeCount; node++) {
		for (const field of FIELDS) {
			for (let i = 0, n = tree.fieldCount(field, node); i < n; i++) {
				const child = tree.field(i, field, node);
				if (child === 0) continue;
				// a full TypeScript tree gives a name its annotation once it is read
				const late = child >= node && !tree._typescript;
				if (late || children.has(child)) {
					findings.push(`${child} in ${node}`);
				}
				children.add(child);
			}
		}
	}
	const copy = /** @type {EstreeSource} */ (
		copyOf(/** @type {EstreeSource} */ (tree.estree(program)))
	);
	const compiled = new parser.SyntaxTree(tree._typescript);
	const twoPass = new parser.SyntaxTree(tree._typescript);
	try {
		compiled.addEstree(copy, source);
		twoPass._addEstreeInOrder(copy, source, false);
		if (!isDeepStrictEqual(treeColumns(compiled), treeColumns(twoPass))) {
			findings.push("the compiled ESTree writer writes another tree");
		}
	} finally {
		compiled.release();
		twoPass.release();
		tree.release();
	}
	return findings;
};

/**
 * The public entry points a fixture's `parse.json` may name, the document
 * parse first.
 * @type {Record<string, ParseEntry>}
 */
const ENTRIES = {
	parseProgram: {
		positions: true,
		read: (source, options, log, { pos }) => {
			/** @type {string[]} */
			const errors = [];
			const tree = answerOf(() => {
				const program = parser.parseProgram(source, pos, {
					...options,
					parseError: (input, code, start, end, severity) => {
						errors.push(errorText(severity, start, end, code));
					}
				});
				return program === undefined
					? "undefined"
					: syntaxTreeText(parser, [program]);
			});
			return [
				["tree", tree],
				["errors", errors.join(" ")]
			];
		}
	},
	// Over a build's options, as `javascriptParse.js` gives them.
	parse: {
		records: true,
		read: (source, options, log) => [
			[
				"estree",
				answerOf(() =>
					treeText(
						plain(
							parse(
								source,
								/** @type {import("./javascriptParse").EstreeParseOptions} */ (
									recording(
										source,
										log === undefined
											? options
											: { ...options, comments: false },
										log
									)
								)
							).ast
						)
					)
				)
			]
		]
	},
	// As a module concatenated with others is analysed, every reference recorded.
	analyzeScope: {
		read: (source, options) => [
			[
				"scopes",
				answerOf(() => {
					const { analyzeScope } = scopes;
					const analysis = analyzeScope(
						/** @type {number} */ (
							parser.parseProgram(source, 0, {
								sourceType: "module",
								...options,
								scopes: true
							})
						),
						true
					);
					const shorthands = [...analysis.shorthandIdentifierStarts];
					return [
						scopesText(analysis),
						...(shorthands.length === 0
							? []
							: [`shorthands: ${shorthands.join(" ")}`])
					].join("\n");
				})
			]
		]
	},
	tokenizer: {
		read: (source, options) => [["tokens", tokenLine(source, options)]]
	}
};

/**
 * The printers a print set's `print` may name.
 * @type {Printers}
 */
const PRINTERS = {
	Processor: JavascriptMinifier,
	enums: parser,
	minimizer: "jsMinify",
	load: () => require("../../lib/javascript/js-minify"),
	asset: "index.js"
};

// Jest passes a block's tests as one call's arguments, which overflow the stack
// where one block holds every fixture.
const FIXTURES_PER_BLOCK = 4000;
const SKIPS_BABEL_CORPUS = process.versions.deno !== undefined;
// Bun and Deno build zlib differently, so the same bytes compress otherwise.
const WEIGHS_GZIP =
	process.versions.bun === undefined && process.versions.deno === undefined;

/**
 * @returns {import("./fixture").FixtureProcessor} a fresh processor, as `printFixture` calls it
 */
const processorOf = () => {
	const processor = new JavascriptMinifier();
	return {
		print: (source, options) => processor.process(source, options),
		keep: (source, options) => processor.process(source, options),
		reprint: (tree, options) => processor.process(tree, options)
	};
};

/**
 * A fixture whose `source` is JavaScript made from what its file holds:
 * `written` is the file's text and `reading` what that is parsed with.
 * @typedef {FixtureEntry & { written?: string, reading?: FixtureOptions }} JavascriptEntry
 */

/**
 * Snapshots each fixture of this part and holds it to the invariants. CI runs
 * `--parts=<n>`, so Jest takes the fixtures on n workers and Bun's `--smol`
 * heap holds each part; a fixture's part follows from its name alone.
 * @param {JavascriptEntry[]=} entries the fixtures, JavaScript's by default
 * @param {string=} title the name of the block holding them
 * @returns {void}
 */
const describeFixtures = (
	entries = fixtures("javascript"),
	title = "JavaScript syntax — invariants"
) => {
	// Every input the JavaScript tests read is a fixture, and each one is read,
	// printed and held to the parser's and printer's own relations; a new fixture
	// needs no code.
	afterAll(saveFixtureSnapshots);
	const all = entries.filter(({ name }) => isInPart(name));
	for (let start = 0; start < all.length; start += FIXTURES_PER_BLOCK) {
		describe(title, () => {
			for (const {
				name,
				dir,
				source,
				written = source,
				reading,
				options,
				behavior,
				gzipLimits,
				mapAnchors,
				runs,
				parses,
				expected
			} of all.slice(start, start + FIXTURES_PER_BLOCK)) {
				// Babel's corpus runs the same parser and printer code on every runtime;
				// Deno skips it, as its runs there take the runtimes job past its timeout.
				const register =
					SKIPS_BABEL_CORPUS && name.startsWith("babel-parser-")
						? describe.skip
						: describe;
				register(name, () => {
					it("tokenizes", () => {
						snapshotEntries(dir, [
							[
								"tokens",
								snapshotOf(
									source,
									tokenLine(source, { sourceType: sourceTypeOf(source) })
								)
							]
						]);
					});

					it("numbers every node once, alike in every run", () => {
						const reports = unlessOverflow(() =>
							numberingRelation({
								walk: (types, visit, given) => {
									new JavascriptMinifier()
										.use(types, visit)
										.process(source, given);
								},
								print: (types, visit, given) => {
									new JavascriptMinifier()
										.use(types, visit)
										.process(source, given);
								},
								types: parser.NodeType,
								walks: [{}]
							})
						);
						if (reports !== OVERFLOW) expect(reports).toEqual([]);
					});

					it("writes its tree children first, alike from ESTree objects", () => {
						if (source.length > INVARIANT_BUDGET) return;
						const findings = unlessOverflow(() => treeFindings(source));
						if (findings !== OVERFLOW) expect(findings).toEqual([]);
					});

					it("parses", () => {
						snapshotEntries(
							dir,
							ENTRIES.parseProgram
								.read(
									written,
									{ sourceType: sourceTypeOf(source), ...reading },
									undefined,
									{ pos: 0 }
								)
								.map(([label, value]) => [label, snapshotOf(source, value)])
						);
					});

					const parsed = expected.filter(
						(entry) => entry.relation === ACORN_RELATION
					);
					it("parses as acorn does", () => {
						expect(unexplained(acornFindings(source), parsed, source)).toEqual(
							[]
						);
					});

					const scoped = expected.filter(
						(entry) => entry.relation === SCOPE_RELATION
					);
					it("scopes as eslint-scope does", () => {
						const goal = syntax.goalFor(source);
						if (goal === null || source.length > INVARIANT_BUDGET) return;
						expect(
							unexplained(
								scopeFindings(source, goal.sourceType).map((report) => ({
									preset: "",
									report
								})),
								supportsEslintScope() ? scoped : [],
								source
							)
						).toEqual([]);
					});

					// What each set printed, for the source map test to read.
					/** @type {Map<PrintOptionSet, string>} */
					const plain = new Map();
					it.each(options.map((one) => [JSON.stringify(one), one]))(
						"prints %s",
						async (_title, one) => {
							if (declaresPrint(one)) {
								snapshotEntries(
									dir,
									await readPrint(PRINTERS, dir, source, one)
								);
								return;
							}
							const print = printFixture(processorOf, source, one);
							const code = answerOf(print.code);
							plain.set(one, code);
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
							const limit = gzipLimits.get(one);
							if (limit !== undefined && WEIGHS_GZIP) {
								expect(gzipSync(code, { level: 9 }).length).toBeLessThanOrEqual(
									limit
								);
							}
						}
					);

					// A source map keeps parts of the print apart; they must join alike.
					it("prints each set alike with a source map, which maps it", () => {
						/** @type {{ preset: string, report: Report }[]} */
						const findings = [];
						for (const one of options) {
							if (declaresPrint(one)) continue;
							// Read anew for each print: a RegExp it names keeps its place.
							const { compress, mangle } = printOptions(one).options;
							/** @type {{ code: string, map?: SourceMap } | undefined} */
							let withMap;
							const code = answerOf(() => {
								withMap = /** @type {{ code: string, map?: SourceMap }} */ (
									new JavascriptMinifier().process(source, {
										...printOptions(one).options,
										source: "index.js",
										content: source
									})
								);
								return withMap.code;
							});
							// Printed here where a filter ran this test alone.
							const plainly =
								plain.get(one) ||
								answerOf(
									() =>
										/** @type {{ code: string }} */ (
											new JavascriptMinifier().process(
												source,
												printOptions(one).options
											)
										).code
								);
							/** @type {Report[]} */
							const reports =
								code === plainly
									? []
									: [
											{
												relation: MAP_RELATION,
												what: "prints otherwise",
												repro: `    ${plainly}\n      -> ${code}`
											}
										];
							if (withMap !== undefined) {
								reports.push(
									...mapReports(
										withMap.code,
										/** @type {SourceMap} */ (withMap.map),
										source,
										{
											names: !compress && !mangle && compress === mangle,
											anchors: mapAnchors.get(one)
										}
									)
								);
							}
							for (const report of reports) {
								findings.push({ preset: JSON.stringify(one), report });
							}
						}
						expect(
							unexplained(
								findings,
								expected.filter((entry) => entry.relation === MAP_RELATION),
								source
							)
						).toEqual([]);
					});

					it('prints {"mode":"copy"}', () => {
						const code = answerOf(
							() =>
								new JavascriptMinifier().process(source, { mode: "copy" }).code
						);
						snapshotEntries(dir, [
							["code", snapshotOf(source, snapshotText(code))]
						]);
					});

					for (const run of parses) {
						it(`parses ${JSON.stringify(run)}`, () => {
							snapshotEntries(dir, readRun(ENTRIES, source, run));
						});
					}

					const titles = behavior.map((one) => JSON.stringify(one));
					// A `behavior` entry naming no preset answers for every marked set, one
					// naming sets as JSON for those, and one naming `format` or `beautify`
					// for the invariants' own run.
					const marked = expected.filter(
						({ relation, presets }) =>
							(relation === "behavior" || relation === SECOND_PRINT_RELATION) &&
							(presets === undefined ||
								presets.every((preset) => titles.includes(preset)))
					);

					// Opt-in for the compressing sets, as running costs a fresh context per
					// run; the invariants run every script under the presets printing alone.
					if (behavior.length > 0) {
						/** @type {[string, PrintOptionSet, FixtureEntry["runs"][number]][]} */
						const programs = [];
						for (const [index, one] of behavior.entries()) {
							const title = titles[index];
							for (const run of runs) {
								programs.push([
									run.given === "" ? title : `${title} given ${run.given}`,
									one,
									run
								]);
							}
						}
						it.each(programs)(
							"runs as its source when printed %s",
							(title, one, { before, after }) => {
								const set = JSON.stringify(one);
								/**
								 * @param {string} program the source or a print
								 * @returns {string} its print under the set
								 */
								const print = (program) =>
									/** @type {{ code: string }} */ (
										new JavascriptMinifier().process(
											program,
											printOptions(one).options
										)
									).code;
								/**
								 * @param {string} program the source or its print
								 * @returns {string} it between what the fixture runs around it
								 */
								const run = (program) =>
									[before, program, after].filter(Boolean).join("\n");
								const code = print(source);
								const again = print(code);
								/** @type {Report[]} */
								const found = [];
								for (const [relation, printed] of again === code
									? [["behavior", code]]
									: [
											["behavior", code],
											[SECOND_PRINT_RELATION, again]
										]) {
									const reports = behaviorDifference(
										run(source),
										run(printed),
										one.sourceType === "module" && syntax.runsModules()
											? { module: true }
											: {}
									);
									// A marked fixture that is never run would hold nothing; Bun runs no
									// program that may make a promise, and an older V8 refuses newer syntax.
									if (
										reports === null &&
										(process.versions.bun !== undefined ||
											refusedHere(run(source)))
									) {
										return;
									}
									expect(reports).not.toBeNull();
									for (const report of /** @type {Report[]} */ (reports)) {
										found.push({ ...report, relation });
									}
								}
								expect(
									unexplained(
										found.map((report) => ({ preset: set, report })),
										marked.filter(
											({ presets }) =>
												presets === undefined || presets.includes(set)
										),
										source
									)
								).toEqual([]);
							}
						);
					}

					it("holds its invariants", () => {
						expect(
							unexplained(
								invariantFindings(syntax, [[name, source]]),
								expected.filter(
									(entry) =>
										!marked.includes(entry) &&
										entry.relation !== MAP_RELATION &&
										!parsed.includes(entry) &&
										!scoped.includes(entry)
								),
								source
							)
						).toEqual([]);
					});
				});
			}
		});
	}
};

/**
 * Holds every fixture together to the relations no single one can show, in
 * part 1 alone.
 * @returns {void}
 */
const describeAcrossFixtures = () => {
	if (currentPart()[0] !== 1) return;
	describe("JavaScript syntax — invariants", () => {
		const all = fixtures("javascript");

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
					() => require("./syntaxInvariants/javascript"),
					all
				);
			});
			// A runtime without V8's inspector has nothing to count with.
			if (left !== null) expect(left).toEqual([]);
		});
	});
};

module.exports = {
	describeAcrossFixtures,
	describeFixtures,
	errorText,
	treeFindings
};
