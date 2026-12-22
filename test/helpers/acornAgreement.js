"use strict";

const acorn = require("acorn");
const { INVARIANT_BUDGET, isStackOverflow } = require("./fixture");
const { estree, plain } = require("./javascriptParse");

/** @import { Report } from "./syntaxInvariants/relations.js" */
/** @import { Token } from "../../lib/javascript/syntax-parser.js" */
/** @import { AcornComment, EstreeParseOptions, PlainData } from "./javascriptParse.js" */

/** @typedef {Omit<EstreeParseOptions & acorn.Options, "onComment" | "onToken">} OptionSet options both parsers read alike */

const ACORN_RELATION = "acorn";
// The legacy `assert` clause webpack reads and acorn has dropped.
const LEGACY_ASSERT = / assert \{/;
// How much of either parser's answer a report shows, from where they part.
const EXCERPT = 120;

/** @type {[string, OptionSet][]} */
const OPTION_SETS = [
	["script, latest", { ecmaVersion: "latest", sourceType: "script" }],
	[
		"module with locations and ranges",
		{
			ecmaVersion: "latest",
			sourceType: "module",
			locations: true,
			ranges: true
		}
	],
	["commonjs, latest", { ecmaVersion: "latest", sourceType: "commonjs" }],
	["script, es3", { ecmaVersion: 3 }],
	["script, es5", { ecmaVersion: 5 }],
	["script, es2015", { ecmaVersion: 2015 }],
	["script, es2017", { ecmaVersion: 2017 }],
	["script, es2018", { ecmaVersion: 9 }],
	["module, es2020", { ecmaVersion: 2020, sourceType: "module" }],
	["module, es2022", { ecmaVersion: 2022, sourceType: "module" }],
	[
		"script with everything allowed, from a file",
		{
			ecmaVersion: "latest",
			allowReturnOutsideFunction: true,
			allowImportExportEverywhere: true,
			allowAwaitOutsideFunction: true,
			allowSuperOutsideMethod: true,
			allowHashBang: true,
			allowReserved: true,
			locations: true,
			sourceFile: "a.js"
		}
	],
	[
		"script with reserved words refused and parens preserved",
		{ ecmaVersion: "latest", allowReserved: "never", preserveParens: true }
	],
	[
		"module with private fields unchecked",
		{ ecmaVersion: "latest", sourceType: "module", checkPrivateFields: false }
	],
	[
		"strict script without hashbang",
		{ ecmaVersion: "latest", strict: true, allowHashBang: false }
	],
	["script, es2021 with hashbang", { ecmaVersion: 2021, allowHashBang: true }]
];

/**
 * What a parser makes of a program, as one text: its tree, comments and
 * tokens, or the error it threw with where it was raised; null out of stack.
 * @template C, K, T
 * @param {(source: string, options: OptionSet & { onComment: C[], onToken: K[] }) => T} parse the parser, collecting comments of type `C` and tokens of type `K`
 * @param {string} source the program text
 * @param {OptionSet} options parse options
 * @returns {string | null} the outcome
 */
const outcomeOf = (parse, source, options) => {
	/** @type {C[]} */
	const comments = [];
	/** @type {K[]} */
	const tokens = [];
	/** @type {PlainData} */
	let outcome;
	try {
		const ast = parse(source, {
			...options,
			onComment: comments,
			onToken: tokens
		});
		outcome = {
			ast: plain(ast),
			comments: plain(comments),
			tokens: plain(tokens)
		};
	} catch (err) {
		if (isStackOverflow(err)) return null;
		const { message, pos, loc, raisedAt } =
			/** @type {Error & { pos?: number, loc?: { line: number, column: number }, raisedAt?: number }} */ (
				err
			);
		outcome = plain({ error: message, pos, loc, raisedAt });
	}
	return JSON.stringify(outcome);
};

/**
 * Holds webpack's parser to acorn's tree, comments, tokens and errors for a
 * program, under every option set; a source past `INVARIANT_BUDGET` is skipped.
 * @param {string} source the program text
 * @param {[string, OptionSet][]=} more named option sets to hold it to besides
 * @returns {{ preset: string, report: Report }[]} where the two part
 */
const acornFindings = (source, more = []) => {
	/** @type {{ preset: string, report: Report }[]} */
	const findings = [];
	if (source.length > INVARIANT_BUDGET || LEGACY_ASSERT.test(source)) {
		return findings;
	}
	for (const [name, options] of [...OPTION_SETS, ...more]) {
		const ours = outcomeOf(
			(
				code,
				/** @type {OptionSet & { onComment: AcornComment[], onToken: Token[] }} */ given
			) => estree(code, given),
			source,
			options
		);
		const theirs = outcomeOf(
			(
				code,
				/** @type {OptionSet & { onComment: acorn.Comment[], onToken: acorn.Token[] }} */ given
			) => acorn.parse(code, given),
			source,
			options
		);
		// Which of the two runs out of stack first is the engine's.
		if (ours === null || theirs === null || ours === theirs) continue;
		let at = 0;
		while (ours[at] === theirs[at]) at++;
		at = Math.max(0, at - EXCERPT / 2);
		findings.push({
			preset: name,
			report: {
				relation: ACORN_RELATION,
				what: "parses otherwise",
				repro: `    ${ours.slice(at, at + EXCERPT)}\n      acorn: ${theirs.slice(at, at + EXCERPT)}`
			}
		});
	}
	return findings;
};

module.exports = { ACORN_RELATION, acornFindings };
