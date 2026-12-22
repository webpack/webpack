"use strict";

const fs = require("fs");
const path = require("path");
const { ReplaceSource, RawSource } = require("webpack-sources");
const {
	packScopeLog,
	scopeLogOfEdited,
	scopeLogOfSource
} = require("../../../lib/javascript/PackedScopeLog");
const {
	analyzeScope,
	analyzeScopeLog
} = require("../../../lib/javascript/ScopeAnalyzer");
const {
	insertedTextsOf,
	replaceLogged
} = require("../../../lib/javascript/insertedNames");
const { parseProgram, ScopeLog } =
	require("../../../lib/javascript/syntax").parser;
const { fixture, fixtures } = require("../../helpers/fixture");

/** @typedef {[number, number, string, InsertedName[]?]} Edit start, inclusive end and text of a replacement, and the declarations its generator logged */
/** @import { InsertedName } from "../../../lib/javascript/insertedNames" */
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
	parseProgram(original, 0, { sourceType: "module", scopes: buildLog });
	const packed = packScopeLog(buildLog);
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
 * @returns {import("../../../lib/javascript/ScopeAnalyzer").ScopeAnalysis} the analysis of its parse
 */
const analyzeParsed = (code) =>
	analyzeScope(parseProgram(code, 0, { sourceType: "module", scopes: true }));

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
