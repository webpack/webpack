"use strict";

const fs = require("fs");
const path = require("path");
const {
	CachedSource,
	ConcatSource,
	ReplaceSource,
	RawSource
} = require("webpack-sources");
const {
	initLayoutOfLog,
	initLayoutOfTree,
	packScopeLog,
	scopeLogOfEdited,
	scopeLogOfGenerated,
	scopeLogOfSource,
	statementsOf
} = require("../../lib/javascript/PackedScopeLog");
const {
	analyzeScope,
	analyzeScopeLog
} = require("../../lib/javascript/ScopeAnalyzer");
const {
	insertedTextsOf,
	logFragment,
	logGenerated,
	recordFragments,
	replaceLogged
} = require("../../lib/javascript/insertedNames");
const { parseProgram, parsedTree, ScopeLog } =
	require("../../lib/javascript/syntax").parser;
const InitFragment = require("../../lib/template/InitFragment");
const { fixture, fixtures } = require("../helpers/fixture");

/** @typedef {[number, number, string, InsertedName[]?]} Edit start, inclusive end and text of a replacement, and the declarations its generator logged */
/** @import { InsertedName } from "../../lib/javascript/insertedNames" */
/** @import { InitLayout } from "../../lib/optimize/ConcatenatedModule" */
/** @import { SyntaxTree } from "../../lib/javascript/syntax-parser" */
/** @import { Scope } from "../../lib/javascript/ScopeAnalyzer" */
/** @import { Source } from "webpack-sources" */
/** @import { GenerateContext } from "../../lib/module/Generator" */
/** @typedef {{ source: string, edits: Edit[], prefix?: string, suffix?: string, refused?: boolean, why: string }} EditCase */

// Each case is an entry of a fixture's `edits.json`: the edits code generation
// makes to the source the build parsed, and the text it puts around them.

/** @type {EditCase[]} */
const cases = fixtures("javascript").flatMap(({ dir, source }) => {
	const file = path.join(dir, "edits.json");
	return fs.existsSync(file)
		? /** @type {Omit<EditCase, "source">[]} */ (
				JSON.parse(fs.readFileSync(file, "utf8"))
			).map((one) => ({ ...one, source }))
		: [];
});

/** A name spelled with an escape, whose packed log keeps its spelling. */
const escaped = fixture("javascript", "packed-scope-log-an-escaped-name");
/** A module whose one read a define replaces. */
const definedValue = fixture("javascript", "packed-scope-log-defined-value");
/** A source no edit touches. */
const declared = fixture("javascript", "packed-scope-log-declared-constant");
/** A module the build parses, which a render hook may rewrite. */
const rendered = fixture(
	"javascript",
	"packed-scope-log-a-module-a-render-hook-rewrites"
);

/**
 * Packs the log of the original's parse and maps it through the edits.
 * @param {string} original the source the build parses
 * @param {Edit[]} edits the replacements code generation makes
 * @param {string=} prefix generated text before the edited original
 * @param {string=} suffix generated text after it
 * @returns {{ code: string, log: InstanceType<typeof ScopeLog> | undefined }} the generated code and its mapped log
 */
const mapEdits = (original, edits, prefix = "", suffix = "") => {
	const buildLog = new ScopeLog();
	const program = parseProgram(original, 0, {
		sourceType: "module",
		scopes: buildLog
	});
	const packed = packScopeLog(buildLog);
	packed.statements = statementsOf(
		/** @type {SyntaxTree} */ (parsedTree()),
		program
	);
	const source = new ReplaceSource(new RawSource(original));
	for (const [start, end, text, names] of edits) {
		if (names === undefined) source.replace(start, end, text);
		else replaceLogged(source, start, end, text, names);
	}
	const code = `${prefix}${source.source()}${suffix}`;
	const log = scopeLogOfEdited(
		packed,
		original,
		source.getReplacements(),
		insertedTextsOf(source),
		prefix,
		code
	);
	return { code, log };
};

/**
 * @param {string} code generated code
 * @returns {import("../../lib/javascript/ScopeAnalyzer").ScopeAnalysis} the analysis of its parse
 */
const analyzeParsed = (code) =>
	analyzeScope(parseProgram(code, 0, { sourceType: "module", scopes: true }));

/**
 * @param {InitLayout | undefined} layout an init function's layout
 * @returns {InitLayout | undefined} the layout, its edits in source order
 */
const sortedLayout = (layout) =>
	layout && {
		...layout,
		edits: [...layout.edits].sort((a, b) => a[0] - b[0] || a[1] - b[1])
	};

/**
 * @param {string} code generated code
 * @returns {InitLayout | undefined} the init function's layout its parse tells
 */
const layoutOfParse = (code) => {
	const program = parseProgram(code, 0, { sourceType: "module", scopes: true });
	return initLayoutOfTree(
		program,
		analyzeScope(program).moduleScope,
		code.length
	);
};

/** The statements an init function moves, under every statement holding them. */
const initStatements = fixture(
	"javascript",
	"packed-scope-log-init-statements"
);

/**
 * @param {Edit[]} edits more edits of the init statements, after their exports'
 * @returns {{ code: string, log: InstanceType<typeof ScopeLog>, moduleScope: Scope, layout: InitLayout | undefined }} the generated code, its mapped log, the module scope that tells and the layout
 */
const mapInitStatements = (edits) => {
	/** @type {Edit[]} */
	const all = [
		[29, 35, ""],
		[50, 54, "_a__WEBPACK_IMPORTED_MODULE_0__.value"],
		[57, 63, ""],
		[124, 130, ""],
		[269, 275, ""],
		[
			433,
			447,
			"/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (",
			[["const", "__WEBPACK_DEFAULT_EXPORT__", true]]
		],
		[457, 456, ")"],
		...edits
	];
	const { code, log } = mapEdits(
		initStatements,
		all.sort((a, b) => a[0] - b[0])
	);
	expect(log).toBeDefined();
	const analysis = analyzeScopeLog(
		/** @type {InstanceType<typeof ScopeLog>} */ (log),
		0
	);
	const mappedLog = /** @type {InstanceType<typeof ScopeLog>} */ (log);
	return {
		code,
		log: mappedLog,
		moduleScope: analysis.moduleScope,
		layout: initLayoutOfLog(mappedLog, analysis.moduleScope, code.length)
	};
};

/**
 * @param {InstanceType<typeof ScopeLog>} log a log
 * @returns {number} how many of its events start before an event logged earlier
 */
const lateEvents = (log) => {
	let late = 0;
	let last = -1;
	for (let i = 0; i < log.count; i++) {
		if (log.starts[i] < last) late++;
		else last = log.starts[i];
	}
	return late;
};

/**
 * @param {string} code generated code
 * @returns {InstanceType<typeof ScopeLog>} the log its parse writes
 */
const logOfParse = (code) => {
	const log = new ScopeLog();
	parseProgram(code, 0, { sourceType: "module", scopes: log });
	return log;
};

describe("PackedScopeLog", () => {
	it.each(cases.filter((one) => !one.refused))(
		"should map a log through $why",
		({ source, edits, prefix, suffix }) => {
			const { code, log } = mapEdits(source, edits, prefix, suffix);
			expect(log).toBeDefined();
			const analysis = analyzeScopeLog(
				/** @type {InstanceType<typeof ScopeLog>} */ (log),
				0
			);
			const parsed = analyzeParsed(code);
			expect(analysis.unresolvedReferences).toEqual(
				parsed.unresolvedReferences
			);
			expect(analysis.shorthandIdentifierStarts).toEqual(
				parsed.shorthandIdentifierStarts
			);
			expect(analysis.moduleScope).toEqual(parsed.moduleScope);
			// where the log tells an init function's layout, it is the parse's
			expect([undefined, sortedLayout(layoutOfParse(code))]).toContainEqual(
				sortedLayout(
					initLayoutOfLog(
						/** @type {InstanceType<typeof ScopeLog>} */ (log),
						analysis.moduleScope,
						code.length
					)
				)
			);
			// the analysis sorts events by start, in linear time when few come late
			expect(
				lateEvents(/** @type {InstanceType<typeof ScopeLog>} */ (log))
			).toBeLessThanOrEqual(lateEvents(logOfParse(code)));
		}
	);

	it.each(cases.filter((one) => one.refused))(
		"should refuse $why",
		({ source, edits, prefix, suffix }) => {
			expect(mapEdits(source, edits, prefix, suffix).log).toBeUndefined();
		}
	);

	it("should keep an escaped name", () => {
		const buildLog = new ScopeLog();
		parseProgram(escaped, 0, { sourceType: "module", scopes: buildLog });
		const packed = packScopeLog(buildLog);
		const log = scopeLogOfEdited(packed, escaped, [], undefined, "", escaped);
		expect(log).toBeDefined();
		expect(
			analyzeScopeLog(/** @type {InstanceType<typeof ScopeLog>} */ (log), 0)
				.moduleScope
		).toEqual(analyzeParsed(escaped).moduleScope);
	});

	it("should map only edits of the source the build parsed", () => {
		const text = rendered;
		const parsed = new RawSource(text);
		const buildLog = new ScopeLog();
		parseProgram(text, 0, { sourceType: "module", scopes: buildLog });
		const packed = packScopeLog(buildLog);
		const own = new ReplaceSource(parsed);
		expect(scopeLogOfSource(packed, own, text, parsed)).toBeDefined();
		// a render hook's edits of other text at the same offsets
		const other = "      value = 42;\nconsume(value);\n";
		const hooked = new ReplaceSource(new RawSource(other));
		expect(scopeLogOfSource(packed, hooked, other, parsed)).toBeUndefined();
		// white space blanking parts of the parsed text keeps every offset
		const blanked = new ReplaceSource(parsed);
		blanked.replace(0, 4, "     ");
		const blankedCode = /** @type {string} */ (blanked.source());
		const ownOfBlanked = new ReplaceSource(blanked);
		expect(
			scopeLogOfSource(packed, ownOfBlanked, blankedCode, parsed)
		).toBeDefined();
		// a removed statement's `;` and an arrow's moved `)` name nothing
		for (const content of [";    ", "    )"]) {
			const marked = new ReplaceSource(parsed);
			marked.replace(0, 4, content);
			expect(
				scopeLogOfSource(
					packed,
					new ReplaceSource(marked),
					/** @type {string} */ (marked.source()),
					parsed
				)
			).toBeDefined();
		}
		const rewritten = new ReplaceSource(parsed);
		rewritten.replace(0, 4, "let  ");
		expect(
			scopeLogOfSource(
				packed,
				new ReplaceSource(rewritten),
				/** @type {string} */ (rewritten.source()),
				parsed
			)
		).toBeUndefined();
	});

	it("should lay out an init function from a log as a parse does", () => {
		const { code, layout } = mapInitStatements([]);
		expect(layout).toBeDefined();
		expect(sortedLayout(layout)).toEqual(sortedLayout(layoutOfParse(code)));
	});

	it.each([
		{
			title: "a declaration whose keyword an edit removed",
			edits: [[247, 250, ""]]
		},
		{
			title: "a declaration an edit put in whose end it does not tell",
			edits: [
				[
					28,
					27,
					"var y, z;",
					[
						["var", "y", false],
						["var", "z", false]
					]
				]
			]
		}
	])("should leave the layout of $title to a parse", ({ edits }) => {
		expect(mapInitStatements(/** @type {Edit[]} */ (edits)).layout).toBe(
			undefined
		);
	});

	it("should leave the layout of a declaration an edit put in a scope to a parse", () => {
		const { code, log, moduleScope } = mapInitStatements([]);
		// as though the default export's declaration sat in a block
		log.scope("block", "BlockStatement", 0, 0, code.length, 0, -1);
		expect(initLayoutOfLog(log, moduleScope, code.length)).toBe(undefined);
	});

	it("should leave the layout to a parse where the build logged no statements", () => {
		const buildLog = new ScopeLog();
		parseProgram(declared, 0, { sourceType: "module", scopes: buildLog });
		const log = /** @type {InstanceType<typeof ScopeLog>} */ (
			scopeLogOfEdited(
				packScopeLog(buildLog),
				declared,
				[],
				undefined,
				"",
				declared
			)
		);
		expect(
			initLayoutOfLog(log, analyzeScopeLog(log, 0).moduleScope, declared.length)
		).toBe(undefined);
	});

	it("should map expressions parsed alone past the texts it keeps", () => {
		for (let i = 0; i < 300; i++) {
			const { log } = mapEdits(definedValue, [[17, 17, `\`\${b}\` + ${i}`]]);
			expect(log).toBeDefined();
		}
	});

	it("should read the declarations init fragments put before the edited original", () => {
		const parsed = new RawSource(declared);
		const buildLog = new ScopeLog();
		const program = parseProgram(declared, 0, {
			sourceType: "module",
			scopes: buildLog
		});
		const packed = packScopeLog(buildLog);
		packed.statements = statementsOf(
			/** @type {SyntaxTree} */ (parsedTree()),
			program
		);
		/**
		 * @param {string} text a logged fragment's text
		 * @param {string} name the name it declares
		 * @param {string} other text before it no fragment logged
		 * @param {Source} inner the source it wraps
		 * @returns {ConcatSource} the source the fragment wraps around the inner one
		 */
		const wrap = (text, name, other, inner) => {
			const fragment = logFragment(new InitFragment(text, 0, 0), [
				["var", name, true]
			]);
			const wrapped = new ConcatSource(other, text, inner);
			recordFragments(wrapped, [fragment], /** @type {GenerateContext} */ ({}));
			return wrapped;
		};
		// a fragment's text at each of two levels of wrapping, which a cache
		// keeps from flattening into one
		const nested = wrap(
			"var c = 1;\n",
			"c",
			"",
			new CachedSource(wrap("var d = c;\n", "d", "", new ReplaceSource(parsed)))
		);
		const nestedCode = /** @type {string} */ (nested.source());
		const log = scopeLogOfSource(packed, nested, nestedCode, parsed);
		expect(log).toBeDefined();
		expect(
			analyzeScopeLog(/** @type {InstanceType<typeof ScopeLog>} */ (log), 0)
				.moduleScope
		).toEqual(analyzeParsed(nestedCode).moduleScope);
		// a declaration no fragment logged before a logged one
		const partlyLogged = wrap(
			"var c = 1;\n",
			"c",
			"let e;\n",
			new ReplaceSource(parsed)
		);
		expect(
			scopeLogOfSource(
				packed,
				partlyLogged,
				/** @type {string} */ (partlyLogged.source()),
				parsed
			)
		).toBeUndefined();
	});

	it("should leave generated code to a parse unless its log tells every declaration", () => {
		expect(scopeLogOfGenerated(new RawSource("var a;"), "var a;")).toBe(
			undefined
		);
		const code = "var a; let b;";
		const source = logGenerated(new RawSource(code), [["var", "a", false]]);
		expect(scopeLogOfGenerated(source, code)).toBe(undefined);
	});

	it("should refuse code that does not hold the edited original", () => {
		const buildLog = new ScopeLog();
		parseProgram(declared, 0, { sourceType: "module", scopes: buildLog });
		const packed = packScopeLog(buildLog);
		expect(
			scopeLogOfEdited(packed, declared, [], undefined, "x", declared)
		).toBe(undefined);
		expect(
			scopeLogOfEdited(packed, declared, [], undefined, "", declared.slice(1))
		).toBe(undefined);
	});
});
