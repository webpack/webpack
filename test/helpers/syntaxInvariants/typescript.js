/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { parser } = require("../../../lib/javascript/syntax");
const { blankTypeScript } = require("../../../lib/typescript/blankTypeScript");
const {
	JS_CUTS,
	JS_SLICE_CONTEXTS,
	jsPurityDigest,
	jsSlices,
	jsSpans
} = require("./javascript");
const { cutsAt } = require("./relations");
const { treePrinters } = require("./treePrints");

/** @import { Report } from "./relations.js" */

/** What a build reads TypeScript as, its ranges kept for the relations. */
const GOAL = Object.freeze({
	sourceType: /** @type {"module"} */ ("module"),
	ecmaVersion: /** @type {"latest"} */ ("latest"),
	ranges: true,
	allowHashBang: true,
	typescript: /** @type {"strip"} */ ("strip")
});

/** What reads TypeScript's own nodes into the tree. */
const FULL_GOAL = Object.freeze({
	...GOAL,
	typescript: /** @type {true} */ (true)
});

// Where a type, a type's member or a parameter stands alone.
/** @type {[string, string][]} */
const TS_SLICE_CONTEXTS = [
	...JS_SLICE_CONTEXTS,
	["type A = ", ";"],
	["type A = { ", " }"],
	["type A<", "> = B;"],
	["type A", " = B;"],
	["type A = typeof ", ";"],
	["type A = [", "];"],
	["let a", ";"],
	["a", "();"],
	["function a(", ") {}"],
	["abstract class A { ", " }"],
	["enum A { ", " }"],
	["enum A ", ""],
	["interface A ", ""],
	["class A implements ", " {}"],
	["interface A extends ", " {}"],
	["import a = ", ";"],
	["declare module 'a' ", ""],
	["declare module 'a' { ", " }"]
];

// Where a cut lands inside a type, beside the constructs JavaScript has.
/** @type {[string, RegExp][]} */
const TS_CUTS = [
	["after an annotation's colon", /\w\??:\s/g],
	["in type arguments", /\w</g],
	["in an object type", /:\s*\{/g],
	["in an interface body", /\binterface\b[^{]*\{/g],
	["in a type alias", /\btype\s+\w[^=\n]*=/g],
	["in a union or intersection", /\s[|&]\s/g],
	["after an assertion", /\b(?:as|satisfies)\s/g],
	["in an enum", /\benum\b[^{]*\{/g],
	["in a namespace", /\b(?:namespace|module|global)\b[^{\n]*\{/g]
];

/**
 * @typedef {object} Blanked
 * @property {string} code the JavaScript the source blanks into
 * @property {number[]} ranges what was skipped, three numbers a range
 */

/**
 * @param {string} source a TypeScript module
 * @returns {Blanked | null} what a build prints it from, null where the parser refuses it
 */
const blank = (source) => {
	/** @type {number[]} */
	const ranges = [];
	try {
		parser.parseProgram(source, 0, { ...GOAL, typeRanges: ranges });
	} catch (err) {
		if (!(err instanceof SyntaxError)) throw err;
		return null;
	}
	return { code: blankTypeScript(source, ranges), ranges };
};

/**
 * A source with the `;` and `)` blanking writes in place of the types they
 * stand for, whose nodes' own bytes hold them; every other type stays.
 * @param {string} source a TypeScript module
 * @returns {string | null} that source, null where the parser refuses it
 */
const punctuated = (source) => {
	const blanked = blank(source);
	if (blanked === null) return null;
	/** @type {number[]} */
	const written = [];
	for (let i = 0; i < blanked.ranges.length; i += 3) {
		if (blanked.ranges[i + 2] === 0) continue;
		written.push(...blanked.ranges.slice(i, i + 3));
	}
	return blankTypeScript(source, written);
};

/**
 * Whether what the parse skipped lies in the source, and blanking it changes
 * nothing outside it and keeps every offset and line.
 * @param {string} source a TypeScript module
 * @returns {Report[]} what breaks either
 */
const typeRangeReports = (source) => {
	const blanked = blank(source);
	if (blanked === null) return [];
	const { code, ranges } = blanked;
	/** @type {Report[]} */
	const reports = [];
	/**
	 * @param {string} what what broke
	 * @param {number} start where it starts
	 * @param {number} end where it ends
	 * @returns {void}
	 */
	const report = (what, start, end) => {
		reports.push({
			relation: "type ranges",
			what,
			repro: `    [${start},${end}] ${JSON.stringify(source.slice(start, end))}`
		});
	};
	const skipped = new Uint8Array(source.length);
	for (let i = 0; i < ranges.length; i += 3) {
		const start = ranges[i];
		const end = ranges[i + 1];
		if (start < 0 || start >= end || end > source.length) {
			report("a skipped range is empty or outside the source", start, end);
			continue;
		}
		skipped.fill(1, start, end);
	}
	if (code.length !== source.length) {
		report("blanking moves offsets", 0, source.length);
		return reports;
	}
	for (let at = 0; at < source.length; at++) {
		if (source[at] === code[at]) continue;
		if (skipped[at] === 0) {
			report("blanking changes what was not skipped", at, at + 1);
		} else if (/[\n\r\u2028\u2029]/.test(source[at])) {
			report("blanking drops a line terminator", at, at + 1);
		}
	}
	return reports;
};

/**
 * What the TypeScript reading answers. Its prints, runs and other readings are
 * those of the JavaScript it blanks into, which JavaScript's own answers hold.
 * @type {import("./index").SyntaxInvariants}
 */
const invariants = {
	printers: () => [],
	lifecycle: () => [],
	respellings: () => [],
	spans: (source) => (blank(source) === null ? null : jsSpans(source, GOAL)),
	slices: (source) => {
		const written = punctuated(source);
		const answered = written === null ? null : jsSlices(written, GOAL);
		return answered === null ? null : answered.reports;
	},
	readings: typeRangeReports,
	digest: (source) =>
		jsPurityDigest(source, GOAL, (code) => {
			const blanked = blank(code);
			return blanked === null
				? ""
				: `${blanked.ranges.join(" ")}\n${blanked.code}`;
		}),
	cuts: (source) => cutsAt(source, [...JS_CUTS, ...TS_CUTS])
};

/**
 * What a full TypeScript tree answers: its types are nodes, held to all a
 * JavaScript node is, and its prints say what it says, types and all.
 * @type {import("./index").SyntaxInvariants}
 */
const fullTree = {
	printers: treePrinters(FULL_GOAL),
	lifecycle: () => [],
	respellings: () => [],
	spans: (source) => {
		try {
			return jsSpans(source, FULL_GOAL);
		} catch (err) {
			if (!(err instanceof SyntaxError)) throw err;
			return null;
		}
	},
	slices: (source) => {
		const answered = jsSlices(source, FULL_GOAL, TS_SLICE_CONTEXTS);
		return answered === null ? null : answered.reports;
	},
	digest: (source) => jsPurityDigest(source, FULL_GOAL, () => ""),
	cuts: (source) => cutsAt(source, [...JS_CUTS, ...TS_CUTS])
};

module.exports = {
	...invariants,
	FULL_GOAL,
	GOAL,
	TS_CUTS,
	blank,
	fullTree
};
