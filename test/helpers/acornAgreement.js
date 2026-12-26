"use strict";

const acorn = require("acorn");
const { Parser, WebpackParser } = require("../../lib/javascript/syntax").parser;
const { INVARIANT_BUDGET, isStackOverflow } = require("./fixture");
const { estree, plainText, samePlainText } = require("./javascriptParse");

/** @import { Report } from "./syntaxInvariants/relations.js" */
/** @import { CollectedComment, Options as TokenizerOptions, Token } from "../../lib/javascript/syntax-parser.js" */
/** @import { AcornComment, EstreeParseOptions } from "./javascriptParse.js" */

/** @typedef {(end: number, loc?: acorn.Position) => void} OnPunctuation */
/** @typedef {{ onInsertedSemicolon: OnPunctuation, onTrailingComma: OnPunctuation }} Punctuation the callbacks for what no token or node shows */
/** @typedef {Omit<EstreeParseOptions & acorn.Options, "onComment" | "onToken" | "onInsertedSemicolon" | "onTrailingComma">} OptionSet options both parsers read alike */

/** @typedef {{ type: string, value: string, start: number, end: number }} CommentFields the fields acorn's and the lazy comments share */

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
 * How each tokenizer reads a source: with locations, ranges and a source file
 * at the editions its lexical grammar turns on.
 * @type {[string, Partial<TokenizerOptions>][]}
 */
const TOKEN_SETS = [
	...[3, 5, 6, 7, 9, 10, 11, 12, 13, 15].map(
		(ecmaVersion) =>
			/** @type {[string, Partial<TokenizerOptions>]} */ ([
				`edition ${ecmaVersion}`,
				{
					ecmaVersion,
					locations: ecmaVersion % 2 === 0,
					ranges: ecmaVersion === 10
				}
			])
	),
	["edition 16", { ecmaVersion: 16 }],
	["latest", { ecmaVersion: "latest" }],
	[
		"latest module, located in a file",
		{
			ecmaVersion: "latest",
			sourceType: "module",
			locations: true,
			ranges: true,
			sourceFile: "input.js"
		}
	],
	["latest without hashbang", { ecmaVersion: "latest", allowHashBang: false }]
];

/**
 * What a program was refused with, and where.
 * @typedef {{ error: string, pos?: number, loc?: { line: number, column: number }, raisedAt?: number }} Refusal
 */

/**
 * What a tokenizer or a parser makes of a program, null out of stack.
 * @template T
 * @typedef {T | Refusal | null} Outcome
 */

/**
 * @template T
 * @param {Outcome<T>} outcome an answer
 * @returns {string | null} its text, null out of stack
 */
const textOf = (outcome) => {
	if (outcome === null) return null;
	try {
		return plainText(outcome);
	} catch (err) {
		if (isStackOverflow(err)) return null;
		throw err;
	}
};

/**
 * @template O, T
 * @param {Outcome<O>} ours webpack's answer
 * @param {Outcome<T>} theirs acorn's
 * @returns {[string, string] | null} both as text where they part, null where they do not or either is out of stack
 */
const partingTexts = (ours, theirs) => {
	if (ours === null || theirs === null) return null;
	try {
		// Writing both as text costs more than reading them, and most are alike.
		if (samePlainText(/** @type {Outcome<O | T>} */ (ours), theirs)) {
			return null;
		}
	} catch (err) {
		if (!isStackOverflow(err)) throw err;
	}
	const text = textOf(ours);
	const answer = textOf(theirs);
	// Which of the two runs out of stack first is the engine's.
	return text === null || answer === null || text === answer
		? null
		: [text, answer];
};

/**
 * @template T
 * @param {(source: string, options: Partial<TokenizerOptions>) => Iterable<T>} tokenizer reads a source's tokens
 * @param {string} source the source
 * @param {Partial<TokenizerOptions>} options how
 * @param {CommentFields[]=} comments what the options collect comments into, compared too
 * @returns {Outcome<{ tokens: T[], comments: CommentFields[] }>} the tokens and comments, or the error with where it was raised; null out of stack
 */
const tokensOf = (tokenizer, source, options, comments = []) => {
	try {
		const tokens = [...tokenizer(source, options)];
		return {
			tokens,
			comments: comments.map(({ type, value, start, end }) => ({
				type,
				value,
				start,
				end
			}))
		};
	} catch (err) {
		if (isStackOverflow(err)) return null;
		const { message, pos, loc, raisedAt } =
			/** @type {Error & { pos?: number, loc?: { line: number, column: number }, raisedAt?: number }} */ (
				err
			);
		return { error: message, pos, loc, raisedAt };
	}
};

/**
 * Holds webpack's tokenizers, run without the parser, to acorn's tokens,
 * comments and errors, comments collected or skipped.
 * @param {string} source the program text
 * @returns {[string, string, string][]} by set and tokenizer, its answer and acorn's where they part
 */
const tokenDifferences = (source) => {
	/** @type {[string, string, string][]} */
	const differences = [];
	for (const [name, options] of TOKEN_SETS) {
		/** @type {acorn.Comment[]} */
		const expected = [];
		/**
		 * @param {string} code the source
		 * @param {Partial<TokenizerOptions>} given how to read it
		 * @returns {Iterable<acorn.Token>} acorn's tokens
		 */
		const reference = (code, given) =>
			acorn.tokenizer(code, /** @type {acorn.Options} */ (given));
		const theirs = tokensOf(
			reference,
			source,
			/** @type {Partial<TokenizerOptions>} */ (
				/** @type {acorn.Options} */ ({ ...options, onComment: expected })
			),
			expected
		);
		const skipping = tokensOf(reference, source, options);
		/** @type {CollectedComment[]} */
		const comments = [];
		/** @type {CollectedComment[]} */
		const lazyComments = [];
		/** @typedef {ReturnType<typeof tokensOf>} Tokens */
		/** @type {[string, Tokens, Tokens][]} */
		const runs = [
			[
				"Parser",
				tokensOf(
					(code, given) => Parser.tokenizer(code, given),
					source,
					{ ...options, onComment: comments },
					comments
				),
				theirs
			],
			[
				"Parser, comments skipped",
				tokensOf(
					(code, given) => Parser.tokenizer(code, given),
					source,
					options
				),
				skipping
			]
		];
		// webpack's own tokens hold offsets alone.
		if (!options.locations && !options.ranges) {
			runs.push([
				"WebpackParser",
				tokensOf(
					(code, given) => WebpackParser.tokenizer(code, given),
					source,
					/** @type {Partial<TokenizerOptions>} */ ({
						...options,
						lazyComments
					}),
					lazyComments
				),
				theirs
			]);
			runs.push([
				"WebpackParser, comments skipped",
				tokensOf(
					(code, given) => WebpackParser.tokenizer(code, given),
					source,
					options
				),
				skipping
			]);
		}
		for (const [tokenizer, ours, answer] of runs) {
			const parting = partingTexts(ours, answer);
			if (parting !== null) {
				differences.push([`${name}, ${tokenizer}`, ...parting]);
			}
		}
	}
	return differences;
};

/**
 * @param {string} ours webpack's answer
 * @param {string} theirs acorn's
 * @param {string} what what is broken
 * @returns {Report} where the two part
 */
const reportOf = (ours, theirs, what) => {
	let at = 0;
	while (ours[at] === theirs[at]) at++;
	at = Math.max(0, at - EXCERPT / 2);
	return {
		relation: ACORN_RELATION,
		what,
		repro: `    ${ours.slice(at, at + EXCERPT)}\n      acorn: ${theirs.slice(at, at + EXCERPT)}`
	};
};

/**
 * What a parser makes of a program: its tree, comments, tokens,
 * inserted semicolons and trailing commas, or the error it threw with where it
 * was raised; null out of stack.
 * @template C, K, T
 * @param {(source: string, options: OptionSet & { onComment: C[], onToken: K[] } & Punctuation) => T} parse the parser, collecting comments of type `C` and tokens of type `K`
 * @param {string} source the program text
 * @param {OptionSet} options parse options
 * @returns {Outcome<{ ast: T, comments: C[], tokens: K[], punctuation: [string, number, acorn.Position | null][] }>} the outcome
 */
const outcomeOf = (parse, source, options) => {
	/** @type {C[]} */
	const comments = [];
	/** @type {K[]} */
	const tokens = [];
	/** @type {[string, number, acorn.Position | null][]} */
	const punctuation = [];
	/**
	 * @param {string} kind what is reported
	 * @returns {OnPunctuation} logs each one's end and, where located, its position
	 */
	const noting = (kind) => (end, loc) => {
		punctuation.push([kind, end, loc || null]);
	};
	try {
		const ast = parse(source, {
			...options,
			onComment: comments,
			onToken: tokens,
			onInsertedSemicolon: noting("semicolon"),
			onTrailingComma: noting("comma")
		});
		return { ast, comments, tokens, punctuation };
	} catch (err) {
		if (isStackOverflow(err)) return null;
		const { message, pos, loc, raisedAt } =
			/** @type {Error & { pos?: number, loc?: { line: number, column: number }, raisedAt?: number }} */ (
				err
			);
		return { error: message, pos, loc, raisedAt };
	}
};

/**
 * Holds webpack's parser and tokenizers to acorn's tree, comments, tokens, inserted semicolons,
 * trailing commas and errors for a program, under every option set; a source
 * past `INVARIANT_BUDGET` is skipped.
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
				/** @type {OptionSet & { onComment: AcornComment[], onToken: Token[] } & Punctuation} */ given
			) => estree(code, given),
			source,
			options
		);
		const theirs = outcomeOf(
			(
				code,
				/** @type {OptionSet & { onComment: acorn.Comment[], onToken: acorn.Token[] } & Punctuation} */ given
			) => acorn.parse(code, given),
			source,
			options
		);
		const parting = partingTexts(ours, theirs);
		if (parting === null) continue;
		findings.push({
			preset: name,
			report: reportOf(...parting, "parses otherwise")
		});
	}
	for (const [preset, ours, theirs] of tokenDifferences(source)) {
		findings.push({
			preset,
			report: reportOf(ours, theirs, "tokenizes otherwise")
		});
	}
	return findings;
};

module.exports = { ACORN_RELATION, acornFindings };
