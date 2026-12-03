"use strict";

const fs = require("fs");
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
	commentText,
	declaresPrint,
	enumValue,
	fixtures,
	printOptions,
	readPrint,
	readRun,
	snapshotOf,
	snapshotText,
	tokenText,
	treeLines,
	unexplained,
	unlessOverflow,
	walkLine
} = require("../../helpers/fixture");
const {
	serializeComponentValue,
	serializeComponentValues,
	serializeDeclaration,
	serializeRules,
	serializeStylesheet
} = require("../../helpers/serializeCssTree");
const {
	invariantFindings,
	unexplainedScaling
} = require("../../helpers/syntaxInvariants");
const { renderBehavior } = require("../../helpers/syntaxInvariants/behavior");
const { purityRelation } = require("../../helpers/syntaxInvariants/relations");
const syntax = require("../../helpers/syntaxInvariants/css");

/** @typedef {import("../../../lib/css/syntax-tokenizer").MutableToken} MutableToken */
/** @typedef {import("../../../lib/css/syntax-parser").CssParseOptions} CssParseOptions */
/** @typedef {import("../../helpers/fixture").ParseEntry} ParseEntry */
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
 * A comment as every language's token line holds it, its text running to the
 * end where it is not closed.
 * @param {string} source a stylesheet
 * @param {number} start where the comment starts
 * @param {number} end where it ends
 * @returns {string} the entry
 */
const cssCommentText = (source, start, end) =>
	commentText(
		source,
		start,
		end,
		start + 2,
		end - start >= 4 && source.startsWith("*/", end - 2) ? end - 2 : end
	);

/**
 * The type flag CSS Syntax §4.3.3 gives a number, percentage or dimension:
 * `number` where its numeric part has a `.` or an exponent.
 * @param {string} numeric the numeric part, without unit or `%`
 * @returns {string} `integer` or `number`
 */
const numberType = (numeric) => (/[.eE]/.test(numeric) ? "number" : "integer");

/**
 * @param {string} source a stylesheet
 * @param {number} start where a string token starts, at its quote
 * @param {number} end where it ends
 * @returns {number} where its value ends: before the closing quote, if any
 */
const stringValueEnd = (source, start, end) => {
	if (
		end - start < 2 ||
		source.charCodeAt(end - 1) !== source.charCodeAt(start)
	) {
		return end;
	}
	let escapes = 0;
	while (source.charCodeAt(end - 2 - escapes) === 0x5c) escapes++;
	return escapes % 2 === 0 ? end - 1 : end;
};

/**
 * Every token the public CSS tokenizer (`readToken`) reads from the start, as
 * one line: each token's kind and offset ranges, then where reading stopped.
 * A token whose value is part of its text adds the value's range (a comment's
 * text, a string's, a url's content, a hash's or at-keyword's name, a
 * function's, a percentage's number, a dimension's number and unit), a comment
 * its opener, a number, percentage or dimension its type flag and an id hash `#`.
 * @param {string} source a stylesheet
 * @returns {string} the token line
 */
const tokenLine = (source) => {
	/** @type {string[]} */
	const out = [];
	const token = /** @type {MutableToken} */ ({});
	let pos = 0;
	for (;;) {
		const read = parser.readToken(source, pos, token);
		if (read === undefined) break;
		const { type, start, end } = read;
		pos = end;
		if (type === parser.TokenType.Comment) {
			out.push(cssCommentText(source, start, end));
			continue;
		}
		/** @type {number[]} */
		const ranges = [start, end];
		let flag = "";
		if (type === parser.TokenType.Url) {
			ranges.push(read.contentStart, read.contentEnd);
		} else if (type === parser.TokenType.String) {
			ranges.push(start + 1, stringValueEnd(source, start, end));
		} else if (type === parser.TokenType.BadString) {
			ranges.push(start + 1, end);
		} else if (type === parser.TokenType.Function) {
			ranges.push(start, end - 1);
		} else if (type === parser.TokenType.AtKeyword) {
			ranges.push(start + 1, end);
		} else if (type === parser.TokenType.Hash) {
			ranges.push(start + 1, end);
			if (read.isId) flag = "#";
		} else if (type === parser.TokenType.Dimension) {
			ranges.push(start, read.unitStart, read.unitStart, end);
			flag = numberType(source.slice(start, read.unitStart));
		} else if (type === parser.TokenType.Percentage) {
			ranges.push(start, end - 1);
			flag = numberType(source.slice(start, end - 1));
		} else if (type === parser.TokenType.Number) {
			flag = numberType(source.slice(start, end));
		}
		out.push(
			tokenText(/** @type {string} */ (KIND_TEXT.get(type)), ranges, flag)
		);
	}
	out.push(`end=${pos}`);
	return out.join(" ");
};

/**
 * Process or parse options with `skip.types` written as `NodeType` names, as
 * the skip set `buildSkipSet` builds from them.
 * @param {Record<string, EXPECTED_ANY>} options the run's options
 * @returns {Record<string, EXPECTED_ANY>} them with the set in place
 */
const skipOptions = (options) => {
	const { skip } = options;
	if (skip === undefined || skip.types === undefined) return options;
	const types = /** @type {string[]} */ (skip.types).map((name) =>
		enumValue(parser.NodeType, name, "NodeType")
	);
	return { ...options, skip: { ...skip, types: buildSkipSet(types) } };
};

/**
 * @template T
 * @typedef {object} CssEntryParts
 * @property {(source: string, pos: number, options: CssParseOptions) => T} parse the call
 * @property {(result: T, source: string) => unknown} serialize its result in css-parsing-tests' JSON form
 * @property {(result: T) => number[]} roots the nodes it returned, which `fields` reads from
 */

/**
 * A `parseA*` entry point's read: its result in css-parsing-tests' JSON form,
 * then its parse errors; under `visit`, each comment token it reads is logged,
 * and under `fields`, each node it returned, before the JSON form reads again.
 * @template T
 * @param {CssEntryParts<T>} parts how to call it and read what it returns
 * @returns {ParseEntry} the entry
 */
const parseEntry = ({ parse, serialize, roots }) => ({
	records: true,
	positions: true,
	trees: true,
	read: (source, options, log, { pos, fields }) => {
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
		const tree =
			fields === undefined || result === undefined
				? undefined
				: treeLines(parser, roots(result), fields);
		const values = [
			result === undefined
				? "undefined"
				: JSON.stringify(serialize(result, source)),
			errors.join(" ")
		];
		if (fields !== undefined) values.push(tree === undefined ? "" : tree);
		return values;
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
 * parse first; `SourceProcessor` logs the visitors its walk fires.
 * @type {Record<string, ParseEntry>}
 */
const ENTRIES = {
	parseAStylesheet: parseEntry({
		parse: (source, pos, options) => parseAStylesheet(source, pos, options),
		serialize: serializeStylesheet,
		roots: asRoot
	}),
	parseAStylesheetsContents: parseEntry({
		parse: (source, pos, options) =>
			parseAStylesheetsContents(source, pos, options),
		serialize: serializeRules,
		roots: asRoots
	}),
	parseABlocksContents: parseEntry({
		parse: (source, pos, options) => parseABlocksContents(source, pos, options),
		serialize: ({ decls, rules }, source) => {
			// Declarations first: reading the rules parses their blocks again.
			const declarations = decls.map(serializeDeclaration);
			return { decls: declarations, rules: serializeRules(rules, source) };
		},
		roots: ({ decls, rules }) => [...decls, ...rules]
	}),
	parseARule: parseEntry({
		parse: (source, pos, options) => parseARule(source, pos, options),
		serialize: (rule, source) =>
			rule === undefined ? undefined : serializeRules([rule], source)[0],
		roots: (rule) => (rule === undefined ? [] : [rule])
	}),
	parseADeclaration: parseEntry({
		parse: (source, pos, options) => parseADeclaration(source, pos, options),
		serialize: (declaration) =>
			declaration === undefined ? undefined : serializeDeclaration(declaration),
		roots: (declaration) => (declaration === undefined ? [] : [declaration])
	}),
	parseAComponentValue: parseEntry({
		parse: (source, pos, options) => parseAComponentValue(source, pos, options),
		serialize: (value) =>
			value === undefined ? undefined : serializeComponentValue(value),
		roots: (value) => (value === undefined ? [] : [value])
	}),
	parseAListOfComponentValues: parseEntry({
		parse: (source, pos, options) =>
			parseAListOfComponentValues(source, pos, options),
		serialize: serializeComponentValues,
		roots: asRoots
	}),
	parseACommaSeparatedListOfComponentValues: parseEntry({
		parse: (source, pos, options) =>
			parseACommaSeparatedListOfComponentValues(source, pos, options),
		serialize: (groups) => groups.map(serializeComponentValues),
		roots: (groups) => {
			/** @type {number[]} */
			const roots = [];
			for (const group of groups) roots.push(...group);
			return roots;
		}
	}),
	SourceProcessor: {
		walks: true,
		read: (source, options, log, { visit }) => [
			walkLine(SourceProcessor, parser, source, skipOptions(options), visit)
		]
	}
};

/**
 * The printers a print set's `print` may name.
 * @type {Printers}
 */
const PRINTERS = {
	Processor: SourceProcessor,
	enums: parser,
	minimizer: "cssMinify",
	load: () => require("../../../lib/css/cssMinify"),
	asset: "index.css"
};

// Every input the CSS tests read is a fixture, and each one is read, printed and
// held to the parser's and printer's own relations; a new fixture needs no code.
describe("CSS syntax — invariants", () => {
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
		expected
	} of all) {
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
				expect(
					snapshotOf(
						source,
						unlessOverflow(() => tokenLine(source))
					)
				).toMatchSnapshot();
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
					return JSON.stringify(serializeStylesheet(stylesheet, source));
				});
				expect(snapshotOf(source, tree)).toMatchSnapshot();
				// The second entry, so the tree's stays as it was.
				expect(snapshotOf(source, errors.join(" "))).toMatchSnapshot();
			});

			it.each(options.map((one) => [JSON.stringify(one), one]))(
				"prints %s",
				async (_title, one) => {
					if (declaresPrint(one)) {
						for (const value of await readPrint(PRINTERS, dir, source, one)) {
							expect(value).toMatchSnapshot();
						}
						return;
					}
					const { options: given, log } = printOptions(one);
					const code = unlessOverflow(
						() =>
							/** @type {{ code: string }} */ (
								new SourceProcessor().process(source, given)
							).code
					);
					expect(snapshotOf(source, snapshotText(code))).toMatchSnapshot();
					if (log !== undefined) {
						expect(snapshotOf(source, log.join(" "))).toMatchSnapshot();
					}
				}
			);

			for (const run of parses) {
				it(`parses ${JSON.stringify(run)}`, () => {
					for (const value of readRun(ENTRIES, source, run)) {
						expect(value).toMatchSnapshot();
					}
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
		const left = unexplainedScaling(() => {
			/** @type {typeof syntax | undefined} */
			let fresh;
			jest.isolateModules(() => {
				fresh = require("../../helpers/syntaxInvariants/css");
			});
			return /** @type {typeof syntax} */ (fresh);
		}, all);
		// A runtime without V8's inspector has nothing to count with.
		if (left !== null) expect(left).toEqual([]);
	});
});
