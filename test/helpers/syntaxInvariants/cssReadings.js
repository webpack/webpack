/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { SourceProcessor } = require("../../../lib/css/syntax");
const parser = require("../../../lib/css/syntax-parser");
const { syntaxTreeText } = require("../fixture");
const { oneLine } = require("./relations");

/** @import { MutableToken } from "../../../lib/css/syntax-tokenizer.js" */
/** @import { CssParseOptions } from "../../../lib/css/syntax-parser.js" */
/** @import { Report } from "./relations.js" */

const {
	A,
	NodeType,
	TokenType,
	Tokenizer,
	closeAtEof,
	containsSubstitutionFunction,
	escapeIdentifier,
	hasSubstitutionInSpan,
	isSimpleIdentifier,
	parseABlocksContents,
	parseACommaSeparatedListOfComponentValues,
	parseAComponentValue,
	parseADeclaration,
	parseAListOfComponentValues,
	parseARule,
	parseAStylesheet,
	parseAStylesheetsContents,
	readParsedTree,
	rulesOf,
	takeParsedTree,
	terminateIdentifier,
	unescapeIdentifier
} = parser;

/** @typedef {string | InstanceType<typeof Tokenizer>} EntryInput */
/** @typedef {(input: EntryInput, pos?: number, options?: CssParseOptions) => number[]} EntryRoots */

/**
 * @param {number | undefined} node what an entry point answered
 * @returns {number[]} it, as roots
 */
const rootOf = (node) => (node === undefined ? [] : [node]);

/** @type {[string, EntryRoots][]} */
const ENTRIES = [
	["parseAStylesheet", (...args) => [parseAStylesheet(...args)]],
	[
		"parseAStylesheetsContents",
		(...args) => parseAStylesheetsContents(...args)
	],
	[
		"parseABlocksContents",
		(...args) => {
			const { decls, rules } = parseABlocksContents(...args);
			return [...decls, ...rules];
		}
	],
	["parseARule", (...args) => rootOf(parseARule(...args))],
	["parseADeclaration", (...args) => rootOf(parseADeclaration(...args))],
	["parseAComponentValue", (...args) => rootOf(parseAComponentValue(...args))],
	[
		"parseAListOfComponentValues",
		(...args) => parseAListOfComponentValues(...args)
	],
	[
		"parseACommaSeparatedListOfComponentValues",
		(...args) => {
			/** @type {number[]} */
			const roots = [];
			for (const group of parseACommaSeparatedListOfComponentValues(...args)) {
				roots.push(...group);
			}
			return roots;
		}
	]
];

// A field the token gains is paid for on every parse, so it is named here.
const TOKEN_FIELDS = "contentEnd,contentStart,end,isId,start,type,unitStart";

/** How much of a text a finding shows. */
const SHOWN = 200;

/** What a parse reads between, and inside, the readings it must not reach. */
const OTHER = "a{color:var(--x)}/*c*/b{}";

/**
 * The types whose token spells a name, with how far in the name starts.
 * @type {Map<number, number>}
 */
const NAMES = new Map([
	[TokenType.Ident, 0],
	[TokenType.Function, 0],
	[TokenType.AtKeyword, 1],
	[TokenType.Hash, 1]
]);

/**
 * @param {MutableToken} token a token
 * @returns {string} it, as text a later token compares with
 */
const textOf = ({ type, start, end }) => `${type}@${start}-${end}`;

/**
 * @param {number[]} roots what an entry point answered
 * @returns {string} their trees
 */
const treesOf = (roots) => syntaxTreeText(parser, roots);

/**
 * Whether every way into the tokenizer and parser reads a stylesheet alike
 * (`entries`), and what the name helpers spell reads back as it was (`helpers`).
 * @param {string} css a stylesheet
 * @returns {Report[]} what is read apart
 */
const cssReadings = (css) => {
	/** @type {Report[]} */
	const reports = [];
	/**
	 * @param {string} relation the relation broken
	 * @param {string} what what broke it
	 * @param {string} detail how
	 * @returns {void}
	 */
	const report = (relation, what, detail) => {
		reports.push({ relation, what, repro: `    ${detail}` });
	};
	/**
	 * @param {string} what what differs
	 * @param {string} expected how the plain reading went
	 * @param {string} got how this one did
	 * @returns {void}
	 */
	const same = (what, expected, got) => {
		if (expected !== got) {
			report(
				"entries",
				what,
				`${oneLine(expected, SHOWN)}\n    then ${oneLine(got, SHOWN)}`
			);
		}
	};
	/**
	 * @param {string[]} comments receives each comment it fires
	 * @returns {InstanceType<typeof Tokenizer>} a stream over the stylesheet
	 */
	const streamOf = (comments) =>
		new Tokenizer(given, 0, undefined, (_input, start, end) =>
			comments.push(`${start}-${end}`)
		);

	// A parse reads a NUL as U+FFFD, a stream leaves that to whoever makes it.
	const given = css.replace(/\0/g, "\uFFFD");
	/** @type {string[]} */
	const comments = [];
	/** @type {string[]} */
	const tokens = [];
	/** @type {Map<string, number>} */
	const names = new Map();
	const plain = streamOf(comments);
	for (;;) {
		const token = plain.consume();
		const fields = Object.entries(token);
		same("a token's fields", TOKEN_FIELDS, Object.keys(token).sort().join(","));
		if (fields.some(([, value]) => value === undefined)) {
			report("entries", "a token's field is unset", textOf(token));
		}
		tokens.push(textOf(token));
		if (token.type === TokenType.EOF) break;
		const skip = NAMES.get(token.type);
		if (skip !== undefined) {
			const end = token.type === TokenType.Function ? token.end - 1 : token.end;
			names.set(given.slice(token.start + skip, end), token.type);
		}
	}

	/** @type {string[]} */
	const refired = [];
	const rewound = streamOf(refired);
	for (const [index, token] of tokens.entries()) {
		rewound.mark();
		rewound.discardMark();
		rewound.mark();
		for (let i = 0; i < 3; i++) rewound.consume();
		rewound.restoreMark();
		same("a token read again after a rewind", token, textOf(rewound.next()));
		// Both step over text not read yet, so neither may move a token that is.
		rewound.skipWhitespace();
		rewound.skipPreludeLeaves();
		same("a cached token stepped over", token, textOf(rewound.consume()));
		if (reports.length > 0) return reports;
		if (index === tokens.length >> 1) {
			const { start } = /** @type {{ start: number }} */ (rewound.next());
			const on = new Tokenizer(given, start);
			on.next();
			same(
				"a parse from where a stream stands",
				treesOf(parseAListOfComponentValues(css, start)),
				treesOf(parseAListOfComponentValues(on))
			);
		}
	}
	same("comments fired over rewinds", comments.join(","), refired.join(","));

	const skipping = new Tokenizer(given);
	for (let at = 0; at < tokens.length; at++) {
		skipping.skipWhitespace();
		const token = textOf(skipping.consume());
		while (
			tokens[at] !== token &&
			tokens[at].startsWith(`${TokenType.Whitespace}@`)
		) {
			at++;
		}
		same("a token past whitespace not read", tokens[at], token);
		if (tokens[at] !== token) return reports;
	}

	for (const [name, parse] of ENTRIES) {
		const expected = treesOf(parse(css, 0, {}));
		same(`${name} by default`, expected, treesOf(parse(css)));
		same(`${name} of a stream`, expected, treesOf(parse(new Tokenizer(given))));
	}
	const values = parseAListOfComponentValues(css);
	if (values.some((node) => rulesOf(node) !== null)) {
		report("entries", "a component value holds rules", oneLine(css, SHOWN));
	}
	const sheet = parseAStylesheet(css);
	for (let at = 0; at < A.childCount(sheet); at++) {
		const rule = A.child(at, sheet);
		const text = css.slice(A.start(rule), A.end(rule));
		if (rulesOf(rule) !== null && !text.includes("{")) {
			report(
				"entries",
				"a rule with no block holds rules",
				oneLine(css, SHOWN)
			);
		}
	}
	// The hook's parse may take the nodes, but not the tokens still to come.
	const hooked = parseAListOfComponentValues(css, 0, {
		comment: (_input, _start, end) => {
			parseAListOfComponentValues(OTHER);
			return end;
		}
	});
	same(
		"a list whose comment hook parses",
		String(values.length),
		String(hooked.length)
	);
	/** @type {string[][]} */
	const errors = [[], []];
	for (const [index, seen] of errors.entries()) {
		parseAStylesheet(css, 0, {
			parseError: (input, code, start) => {
				seen.push(`${code}@${start} of ${input.length}`);
				if (index === 1) {
					same("text closed inside a parse", "a[b]", closeAtEof("a[b"));
				}
			}
		});
	}
	same("errors around text closed", errors[0].join(","), errors[1].join(","));

	/**
	 * @param {number} from a span's start
	 * @param {number} to its end
	 * @returns {void}
	 */
	const search = (from, to) => {
		const text = css.slice(from, to);
		if (
			hasSubstitutionInSpan(from, to) !== containsSubstitutionFunction(text)
		) {
			report("helpers", "a span's substitution", oneLine(text, SHOWN));
		}
	};
	const processor = new SourceProcessor();
	processor.use(
		Object.values(NodeType).filter((type) => typeof type === "number"),
		{
			enter: (path) => search(path.start(), path.end()),
			exit: (path) => search(path.start(), path.end())
		}
	);
	processor.process(css);
	// The search of the tree lent back is its own source's, not the last parse's.
	parseAListOfComponentValues(css);
	const tree = takeParsedTree();
	parseAListOfComponentValues(OTHER);
	if (tree !== null) {
		hasSubstitutionInSpan(0, OTHER.length);
		readParsedTree(tree);
		search(0, css.length);
		tree.release();
	}

	for (const [written, type] of names) {
		const name = unescapeIdentifier(written);
		const escaped = escapeIdentifier(name);
		const read = new Tokenizer(escaped).next();
		if (
			read.type !== TokenType.Ident ||
			read.end !== escaped.length ||
			unescapeIdentifier(escaped) !== name
		) {
			report("helpers", "a name escaped", `${written} -> ${escaped}`);
		}
		const next = unescapeIdentifier(`${terminateIdentifier(written)} next`);
		// Only the end of the input leaves a name on an open `\`.
		if (!given.endsWith(written) && next !== `${name} next`) {
			report("helpers", "a name terminated", `${written} -> ${next}`);
		}
		const simple =
			type === TokenType.Ident &&
			!written.includes("\\") &&
			!written.startsWith("--");
		if (type === TokenType.Ident && isSimpleIdentifier(written) !== simple) {
			report("helpers", "a simple name", written);
		}
	}
	return reports;
};

module.exports = { cssReadings };
