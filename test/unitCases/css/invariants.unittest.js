"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const { SourceProcessor, parser } = require("../../../lib/css/syntax");
const {
	buildSkipSet,
	parseABlocksContents,
	parseACommaSeparatedListOfComponentValues,
	parseAComponentValue,
	parseADeclaration,
	parseAListOfComponentValues,
	parseARule,
	parseAStylesheet,
	parseAStylesheetsContents
} = require("../../../lib/css/syntax-parser");
const {
	OVERFLOW,
	answerCalls,
	checkReadme,
	commentText,
	declaresPrint,
	enumValue,
	fixtures,
	isStackOverflow,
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
const syntax = require("../../helpers/syntaxInvariants/css");

/** @typedef {import("../../../lib/css/syntax-parser").CssParseOptions} CssParseOptions */
/** @typedef {import("../../../lib/css/syntax-parser").CssProcessOptions} CssProcessOptions */
/** @typedef {import("../../../lib/css/syntax-parser").SkipOptions} SkipOptions */
/** @typedef {import("../../helpers/fixture").ParseEntry} ParseEntry */
/** @typedef {import("../../helpers/fixture").FixtureOptions} RunOptions */
/** @typedef {import("../../helpers/fixture").Printers} Printers */
/** @typedef {import("../../helpers/syntaxInvariants/relations").Report} Report */

/** @type {Map<number, string>} */
const KIND_TEXT = new Map(
	Object.entries(parser.TokenType).map(([name, type]) => [
		type,
		name.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase()
	])
);

/**
 * A comment the parser's `comment` hook hands over, which gives no text range,
 * as `tokenize` reports it.
 * @param {string} input what it was read from
 * @param {number} start where the comment starts
 * @param {number} end where it ends
 * @returns {string} the entry
 */
const cssCommentText = (input, start, end) => {
	/** @type {string[]} */
	const out = [];
	parser.tokenize(input.slice(0, end), start, {
		comment: (text, ...ranges) => {
			out.push(commentText(text, ...ranges));
		}
	});
	return out.join(" ");
};

/** @type {Map<number, number>} */
const NODE_TYPE_OF_TOKEN = new Map(
	Object.entries(parser.TokenType)
		.filter(([name]) => name in parser.NodeType)
		.map(([name, type]) => [
			type,
			parser.NodeType[/** @type {keyof typeof parser.NodeType} */ (name)]
		])
);

/**
 * What the tree reader says of a node a token became: the ranges of its parts,
 * value then name, where they are not the whole token, and its flag.
 * @param {number} node the node
 * @param {number} shift what to add to its offsets
 * @returns {{ ranges: number[], flag: string }} its parts and flag
 */
const nodeFacts = (node, shift) => {
	const { A, Flag, NodeType, Part } = parser;
	/** @type {number[]} */
	const ranges = [];
	const [start, end] = A.range(node);
	for (const part of [Part.value, Part.name]) {
		const range = A.rangeOf(part, node);
		if (range !== null && (range[0] !== start || range[1] !== end)) {
			ranges.push(range[0] + shift, range[1] + shift);
		}
	}
	const type = A.type(node);
	let flag = "";
	if (
		type === NodeType.Number ||
		type === NodeType.Percentage ||
		type === NodeType.Dimension
	) {
		flag = A.flag(Flag.integer, node) ? "integer" : "number";
	} else if (A.flag(Flag.id, node)) {
		flag = "#";
	}
	return { ranges, flag };
};

/**
 * What the tree reader says of every node a list-of-component-values parse of
 * the source builds, keyed `start:type`; read at once, as the next parse
 * reuses the nodes. A source deeper than the parser's stack gives none.
 * @param {string} source a stylesheet
 * @returns {Map<string, { ranges: number[], flag: string }>} each node's parts and flag
 */
const factsByStart = (source) => {
	const { A, Field } = parser;
	const fieldIds = Object.values(Field);
	/** @type {Map<string, { ranges: number[], flag: string }>} */
	const facts = new Map();
	/** @type {number[]} */
	let work;
	try {
		work = [...parseAListOfComponentValues(source, 0, {})];
	} catch (err) {
		if (!isStackOverflow(err)) throw err;
		return facts;
	}
	/** @type {Set<number>} */
	const seen = new Set();
	while (work.length > 0) {
		const node = /** @type {number} */ (work.pop());
		// A function's arguments are both its children and its field's items.
		if (seen.has(node)) continue;
		seen.add(node);
		facts.set(`${A.start(node)}:${A.type(node)}`, nodeFacts(node, 0));
		for (const child of A.children(node)) work.push(child);
		for (const id of fieldIds) {
			for (let i = 0, count = A.fieldCount(id, node); i < count; i++) {
				work.push(A.field(i, id, node));
			}
		}
	}
	return facts;
};

/**
 * Every callback the public CSS tokenizer (`tokenize`) makes, in call order, as
 * one line: each token's kind and offset ranges, then where reading stopped.
 * A token adds what the tree reader says of its node (`nodeFacts`), from the
 * whole source's parse or, where that has no such node (a NUL the parse reads
 * as U+FFFD joins tokens), its own; a comment adds its text's range and opener.
 * @see TESTING_DOCS.md#token-lines for what each pair and flag of a token line means
 * @param {string} source a stylesheet
 * @returns {string} the token line
 */
const tokenLine = (source) => {
	const facts = factsByStart(source);
	/** @type {(string | { type: number, start: number, end: number })[]} */
	const out = [];
	const end = parser.tokenize(source, 0, {
		token: (input, { type, start, end }) => {
			out.push({ type, start, end });
		},
		comment: (input, start, end, dataStart, dataEnd) => {
			out.push(commentText(input, start, end, dataStart, dataEnd));
		},
		parseError: (input, code, start, end, severity) => {
			out.push(tokenText(severity, [start, end], `:${code}`));
		}
	});
	// A parse inside a `tokenize` callback would drop its later errors.
	const texts = out.map((entry) => {
		if (typeof entry === "string") return entry;
		const { type, start, end } = entry;
		const nodeType = NODE_TYPE_OF_TOKEN.get(type);
		let fact =
			nodeType === undefined ? undefined : facts.get(`${start}:${nodeType}`);
		if (fact === undefined && nodeType !== undefined) {
			const alone = parseAComponentValue(source.slice(start, end), 0, {});
			if (alone !== undefined && parser.A.type(alone) === nodeType) {
				fact = nodeFacts(alone, start);
			}
		}
		return tokenText(
			/** @type {string} */ (KIND_TEXT.get(type)),
			fact === undefined ? [start, end] : [start, end, ...fact.ranges],
			fact === undefined ? "" : fact.flag
		);
	});
	texts.push(`end=${end}`);
	return texts.join(" ");
};

/**
 * Process options as a fixture writes them, `skip.types` as `NodeType` names.
 * @typedef {Omit<CssProcessOptions, "skip"> & { skip?: Omit<SkipOptions, "types"> & { types?: string[] } }} FixtureOptions
 */

/**
 * Process or parse options with `skip.types` written as `NodeType` names, as
 * the skip set `buildSkipSet` builds from them.
 * @param {FixtureOptions} options the run's options
 * @returns {CssProcessOptions} them with the set in place
 */
const skipOptions = (options) => {
	const { skip, ...rest } = options;
	if (skip === undefined) return rest;
	const { types: names, ...other } = skip;
	if (names === undefined) return { ...rest, skip: other };
	const types = names.map((name) =>
		enumValue(parser.NodeType, name, "NodeType")
	);
	return { ...options, skip: { ...skip, types: buildSkipSet(types) } };
};

/**
 * @template T
 * @typedef {object} CssEntryParts
 * @property {(source: string, pos: number, options: CssParseOptions) => T} parse the call
 * @property {(result: T) => number[]} roots the nodes it returned, which the tree reads from
 * @property {(result: T) => string=} tree its tree, when the roots alone don't tell its shape
 */

/**
 * A `parseA*` entry point's read: the tree of what it returned, then its parse
 * errors; under `visit`, each comment token it reads is logged.
 * @template T
 * @param {CssEntryParts<T>} parts how to call it and read what it returns
 * @returns {ParseEntry} the entry
 */
const parseEntry = ({ parse, roots, tree: treeOf }) => ({
	records: true,
	positions: true,
	read: (source, options, log, { pos }) => {
		/** @type {string[]} */
		const errors = [];
		/** @type {CssParseOptions} */
		const given = {
			...skipOptions(options),
			parseError: (input, code, start, end, severity) => {
				errors.push(tokenText(severity, [start, end], `:${code}`));
			}
		};
		if (log !== undefined) {
			given.comment = (input, start, end) => {
				log.push(cssCommentText(input, start, end));
				return end;
			};
		}
		const result = parse(source, pos, given);
		return [
			[
				"tree",
				result === undefined
					? "undefined"
					: treeOf === undefined
						? syntaxTreeText(parser, roots(result))
						: treeOf(result)
			],
			["errors", errors.join(" ")]
		];
	}
});

/**
 * @param {number} node a node
 * @returns {number[]} it, as the one root
 */
const asRoot = (node) => [node];
/**
 * @param {number[]} nodes nodes
 * @returns {number[]} them
 */
const asRoots = (nodes) => nodes;

/**
 * The public entry points a fixture's `parse.json` may name, the document
 * parse first.
 * @type {Record<string, ParseEntry>}
 */
const ENTRIES = {
	parseAStylesheet: parseEntry({
		parse: (source, pos, options) => parseAStylesheet(source, pos, options),
		roots: asRoot
	}),
	parseAStylesheetsContents: parseEntry({
		parse: (source, pos, options) =>
			parseAStylesheetsContents(source, pos, options),
		roots: asRoots
	}),
	parseABlocksContents: parseEntry({
		parse: (source, pos, options) => parseABlocksContents(source, pos, options),
		roots: ({ decls, rules }) => [...decls, ...rules]
	}),
	parseARule: parseEntry({
		parse: (source, pos, options) => parseARule(source, pos, options),
		roots: (rule) => (rule === undefined ? [] : [rule])
	}),
	parseADeclaration: parseEntry({
		parse: (source, pos, options) => parseADeclaration(source, pos, options),
		roots: (declaration) => (declaration === undefined ? [] : [declaration])
	}),
	parseAComponentValue: parseEntry({
		parse: (source, pos, options) => parseAComponentValue(source, pos, options),
		roots: (value) => (value === undefined ? [] : [value])
	}),
	parseAListOfComponentValues: parseEntry({
		parse: (source, pos, options) =>
			parseAListOfComponentValues(source, pos, options),
		roots: asRoots
	}),
	parseACommaSeparatedListOfComponentValues: parseEntry({
		parse: (source, pos, options) =>
			parseACommaSeparatedListOfComponentValues(source, pos, options),
		roots: (groups) => {
			/** @type {number[]} */
			const roots = [];
			for (const group of groups) roots.push(...group);
			return roots;
		},
		tree: (groups) =>
			groups
				.map((group, i) =>
					group.length === 0
						? `[${i}]`
						: `[${i}]\n${syntaxTreeText(parser, group).replace(/^/gm, "  ")}`
				)
				.join("\n")
	})
};

/**
 * The printers a print set's `print` may name.
 * @type {Printers}
 */
const PRINTERS = {
	Processor: SourceProcessor,
	enums: parser,
	minimizer: "cssMinify",
	load: () => require("../../../lib/css/css-minify"),
	asset: "index.css",
	prepare: (options) =>
		/** @type {RunOptions} */ (
			skipOptions(/** @type {FixtureOptions} */ (options))
		)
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

const SKIPPED = {
	types: buildSkipSet([parser.NodeType.Ident, parser.NodeType.Whitespace])
};

// Every input the CSS tests read is a fixture, and each one is read, printed and
// held to the parser's and printer's own relations; a new fixture needs no code.
describe("CSS syntax — invariants", () => {
	it("minifies zero-length shadow offsets on the first pass", () => {
		const minify = (css) =>
			new SourceProcessor().process(css, {
				mode: "minify",
				mergeDistantRules: true
			}).code;

		const first = minify("{box-shadow:0 0 inset,0 0em,0 0");
		expect(first).toBe("{box-shadow:inset 0 0,0 0,0 0}");
		expect(minify(first)).toBe(first);
	});
	afterAll(saveFixtureSnapshots);
	const all = fixtures("css");
	// Launched by the first marked set only, so a run marking none opens none.
	const renders = renderBehavior("css");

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
			const fixedFile = path.join(dir, "fixed.css");
			if (fs.existsSync(fixedFile)) {
				it("minifies the original and fixed CSS alike", () => {
					const fixed = fs.readFileSync(fixedFile, "utf8");
					const processor = new SourceProcessor();
					const options = {
						mode: /** @type {const} */ ("minify"),
						transforms: { removeDeadRules: false }
					};
					const original = processor.process(source, options).code;
					const corrected = processor.process(fixed, options).code;
					expect(original).not.toBe("");
					expect(original).toBe(corrected);
				});
			}

			it("tokenizes", () => {
				snapshotEntries(dir, [
					[
						"tokens",
						snapshotOf(
							source,
							unlessOverflow(() => tokenLine(source))
						)
					]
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
						walks: [{}, { skip: SKIPPED }]
					})
				);
				if (reports !== OVERFLOW) expect(reports).toEqual([]);
			});

			it("parses", () => {
				/** @type {string[]} */
				const errors = [];
				const tree = unlessOverflow(() => {
					const stylesheet = parseAStylesheet(source, 0, {
						parseError: (input, code, start, end, severity) => {
							errors.push(tokenText(severity, [start, end], `:${code}`));
						}
					});
					return syntaxTreeText(parser, [stylesheet]);
				});
				snapshotEntries(dir, [
					["tree", snapshotOf(source, tree)],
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
					const code = unlessOverflow(print.code);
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
				const code = unlessOverflow(
					() => new SourceProcessor().process(source, { mode: "copy" }).code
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

			if (Object.keys(calls).length > 0) {
				it("answers its calls", () => {
					const { answered, owed } = answerCalls(calls, [
						parser,
						require("../../../lib/css/syntax-core")
					]);
					expect(answered).toEqual(owed);
				});
			}

			// Opt-in, as each set styles the elements its sheet reaches in a browser.
			// One test answers every marked set, so an entry naming one set is not
			// stale for the others.
			if (behavior.length > 0) {
				it("styles as its source when printed", async () => {
					/** @type {{ preset: string, report: Report }[]} */
					const findings = [];
					for (const one of behavior) {
						const { code } = /** @type {{ code: string }} */ (
							new SourceProcessor().process(source, printOptions(one).options)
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
				const findings = invariantFindings(syntax, [[name, source]]);
				const agreed = syntax.agreementReports(source);
				for (const report of agreed || []) {
					findings.push({ label: name, preset: "parse", report });
				}
				const skipped = unlessOverflow(() => syntax.skipReports(source));
				for (const report of Array.isArray(skipped) ? skipped : []) {
					findings.push({ label: name, preset: "parse", report });
				}
				// Without css-tree nothing is compared, so no difference is excused; a
				// fixture marking no set answers no `behavior` entry, so it is stale here.
				const reachable = expected.filter(
					(entry) =>
						(agreed !== null || entry.relation !== "agreement") &&
						(behavior.length === 0 || entry.relation !== "behavior")
				);
				expect(unexplained(findings, reachable, source)).toEqual([]);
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
					() => require("../../helpers/syntaxInvariants/css"),
					all
				);
			});
			// A runtime without V8's inspector has nothing to count with.
			if (left !== null) expect(left).toEqual([]);
		});
	}
});

if (currentPart()[0] === 1) {
	describe("CSS fixture checks", () => {
		const name = "css-minify-export-extract-comments-takes-out-what-true-names";

		it("accepts a README naming a configCases/ path that exists", () => {
			expect(() =>
				checkReadme(path.join(__dirname, "../../fixtures/css", name))
			).not.toThrow();
		});

		it("rejects a README naming a configCases/ path that does not exist", () => {
			const dir = fs.mkdtempSync(path.join(os.tmpdir(), "fixture-readme-"));
			try {
				fs.writeFileSync(
					path.join(dir, "README.md"),
					"The build in `test/configCases/css/minify-css/missing/` tests this.\n"
				);
				expect(() => checkReadme(dir)).toThrow(
					"`test/configCases/css/minify-css/missing/`, which does not exist"
				);
			} finally {
				fs.unlinkSync(path.join(dir, "README.md"));
				fs.rmdirSync(dir);
			}
		});
	});
}
