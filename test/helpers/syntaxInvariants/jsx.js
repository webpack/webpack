/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const {
	JS_CUTS,
	JS_SLICE_CONTEXTS,
	jsPurityDigest,
	jsSlices,
	jsSpans
} = require("./javascript");
const { cutsAt } = require("./relations");
const { treePrinters } = require("./treePrints");
const { TS_CUTS } = require("./typescript");

/** @import { EstreeParseOptions } from "../javascriptParse.js" */

/** What reads JSX into a JavaScript tree. */
const JSX_GOAL = Object.freeze({
	sourceType: /** @type {"module"} */ ("module"),
	ecmaVersion: /** @type {"latest"} */ ("latest"),
	ranges: true,
	allowHashBang: true,
	jsx: true
});

/** What reads JSX into a full TypeScript tree. */
const TSX_GOAL = Object.freeze({
	...JSX_GOAL,
	typescript: /** @type {true} */ (true)
});

/** What reads JSX past TypeScript's types. */
const TSX_STRIP_GOAL = Object.freeze({
	...JSX_GOAL,
	typescript: /** @type {"strip"} */ ("strip")
});

// Where an element's part stands alone.
/** @type {[string, string][]} */
const JSX_SLICE_CONTEXTS = [
	...JS_SLICE_CONTEXTS,
	["<a>", "</a>"],
	["<a ", " />"],
	["<a b=", " />"],
	["<", " />"],
	["<a", " />"],
	["<a>{", "}</a>"]
];

// Where a cut lands inside an element, beside the constructs JavaScript has.
/** @type {[string, RegExp][]} */
const JSX_CUTS = [
	["after an element's angle", /</g],
	["in a tag", /<[\w.:]+\s/g],
	["after an attribute's name", /\s[\w:-]+=/g],
	["in an attribute's string", /[=]\s*["'][^"'\n]/g],
	["in a container", /[>=}]\{/g],
	["in an element's text", />[^<>{}]/g],
	["in a closing tag", /<\s*\//g]
];

/**
 * @param {EstreeParseOptions} goal what a source is read as
 * @param {[string, RegExp][]} patterns where it is cut short
 * @returns {import("./index").SyntaxInvariants} what its tree and its prints answer
 */
const treeInvariants = (goal, patterns) => ({
	printers: treePrinters(goal),
	lifecycle: () => [],
	respellings: () => [],
	spans: (source) => {
		try {
			return jsSpans(source, goal);
		} catch (err) {
			if (!(err instanceof SyntaxError)) throw err;
			return null;
		}
	},
	slices: (source) => {
		const answered = jsSlices(source, goal, JSX_SLICE_CONTEXTS);
		return answered === null ? null : answered.reports;
	},
	digest: (source) => jsPurityDigest(source, goal, () => ""),
	cuts: (source) => cutsAt(source, patterns)
});

module.exports = {
	JSX_GOAL,
	TSX_GOAL,
	TSX_STRIP_GOAL,
	jsx: treeInvariants(JSX_GOAL, [...JS_CUTS, ...JSX_CUTS]),
	tsx: treeInvariants(TSX_GOAL, [...JS_CUTS, ...JSX_CUTS, ...TS_CUTS])
};
