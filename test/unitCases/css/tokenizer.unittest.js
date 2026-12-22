"use strict";

const { fixture } = require("../../helpers/fixture");

// Each fixture's tokens are in `invariants.unittest.js`'s snapshot; these hold
// the token object, the stream, the helpers and what no fixture can hold.

const {
	A,
	NodeType,
	parseAListOfComponentValues,
	Tokenizer,
	TokenType
} = require("../../../lib/css/syntax-parser");

describe("CssSyntax — the token the lexer reuses", () => {
	// The stream writes every token into one instance, so a field added to it is
	// paid on every parse and a field left out of the constructor splits the
	// shape. Both are decisions to take deliberately, which is what this pins.
	/** @type {(keyof import("../../../lib/css/syntax-tokenizer").MutableToken)[]} */
	const FIELDS = [
		"contentEnd",
		"contentStart",
		"end",
		"isId",
		"start",
		"type",
		"unitStart"
	];

	it("carries exactly its fields, all set, before and after a token is read", () => {
		const stream = new Tokenizer(
			fixture(
				"css",
				"css-syntax-the-token-the-lexer-reuses-has-every-field-set-before-a-token-is-read"
			)
		);
		const keys = Object.keys(stream.next());
		expect([...keys].sort()).toEqual(FIELDS);
		for (const field of FIELDS) {
			expect(stream.next()[field]).toBeDefined();
		}
		for (let i = 0; i < 6; i++) {
			expect(Object.keys(stream.consume())).toEqual(keys);
		}
	});
});

describe("CssSyntax — code point and substitution helpers", () => {
	const {
		containsSubstitutionFunction,
		isDigit,
		isHexDigit,
		isIdentCodePoint,
		isIdentStartCodePoint,
		isLetter
	} = require("../../../lib/css/syntax-parser");

	// CSS Syntax §4.2: non-ASCII and `_` start an identifier; a digit or `-` only
	// continues one.
	it.each([
		["isDigit", isDigit, "09", "a"],
		["isHexDigit", isHexDigit, "aF", "g"],
		["isLetter", isLetter, "aZ", "_"],
		["isIdentStartCodePoint", isIdentStartCodePoint, "é_a", "1-"],
		["isIdentCodePoint", isIdentCodePoint, "1-é", " "]
	])("%s classifies code points", (_name, is, accepted, refused) => {
		expect(
			[...(accepted + refused)].filter((character) =>
				is(/** @type {number} */ (character.codePointAt(0)))
			)
		).toEqual([...accepted]);
	});

	it("finds a substitution function in a value", () => {
		expect(containsSubstitutionFunction("var(--x)")).toBe(true);
		expect(
			containsSubstitutionFunction("calc(1px + env(safe-area-inset-top))")
		).toBe(true);
		expect(containsSubstitutionFunction("calc(1px + 2px)")).toBe(false);
		expect(containsSubstitutionFunction("red")).toBe(false);
	});
});

describe("CssSyntax — the token stream", () => {
	/**
	 * @param {Tokenizer} stream a stream
	 * @returns {[number, string]} the next token's type and source text
	 */
	const peek = (stream) => {
		const t = stream.next();
		return [t.type, stream.input.slice(t.start, t.end)];
	};

	it("fires each comment once, even when a mark rewinds over it", () => {
		/** @type {string[]} */
		const seen = [];
		const stream = new Tokenizer(
			fixture(
				"css",
				"css-syntax-the-token-stream-fires-each-comment-once-even-when-a-mark-rewinds"
			),
			0,
			undefined,
			(input, start, end) => seen.push(input.slice(start, end))
		);
		// A discarded mark leaves the cursor where it was.
		stream.mark();
		stream.discardMark();
		stream.mark();
		expect(stream.consume().start).toBe(5);
		expect(stream.consume().type).toBe(TokenType.Whitespace);
		stream.restoreMark();
		// The rewound span is lexed again, comments included, without re-firing.
		expect(peek(stream)).toEqual([TokenType.Ident, "a"]);
		stream.consume();
		expect(peek(stream)).toEqual([TokenType.Whitespace, " "]);
		expect(seen).toEqual(["/*1*/", "/*2*/"]);
	});

	it("steps over whitespace without lexing it, unless a token is cached", () => {
		const stream = new Tokenizer(
			fixture(
				"css",
				"css-syntax-the-token-stream-steps-over-whitespace-without-lexing-it-unless-a"
			)
		);
		stream.skipWhitespace();
		expect(peek(stream)).toEqual([TokenType.Ident, "a"]);
		// The cached `a` is still the next token.
		stream.skipWhitespace();
		expect(stream.next().start).toBe(4);
	});

	it("does not step over a prelude while a token is cached", () => {
		const stream = new Tokenizer(
			fixture(
				"css",
				"css-syntax-the-token-stream-steps-over-a-selector-prelude-up-to-what-has-to-be"
			)
		);
		stream.next();
		stream.skipPreludeLeaves();
		expect(peek(stream)).toEqual([TokenType.Ident, "a"]);
	});

	it("parses on from where an existing stream stands", () => {
		const stream = new Tokenizer(
			fixture(
				"css",
				"css-syntax-the-token-stream-parses-on-from-where-an-existing-stream-stands"
			)
		);
		stream.consume();
		expect(parseAListOfComponentValues(stream).map((n) => A.type(n))).toEqual([
			NodeType.Whitespace,
			NodeType.Ident,
			NodeType.Whitespace,
			NodeType.Ident
		]);
	});
});

describe("CssSyntax — name and range helpers", () => {
	const webpack = require("webpack");
	const { terminateIdentifier, unescapeIdentifier } = webpack.css.syntax.parser;
	const {
		trimCssWhiteSpace,
		asciiLowercaseName,
		isDashedIdentifier,
		isSimpleIdentifier,
		rangeAsciiCaseInsensitiveMatch,
		rangeEquals,
		skipEscape,
		toLowerCaseIfNeeded
	} = require("../../../lib/css/syntax-parser");

	it.each([
		["foo", "foo"],
		["\\31", "\\31 "],
		["\\000031", "\\000031 "],
		["\\000031f", "\\000031f"],
		["\\31 ", "\\31 "],
		["\\31-start", "\\31-start"],
		["\\\\31", "\\\\31"],
		["\\\\\\31", "\\\\\\31 "],
		["\\--foo", "\\--foo"]
	])("preserves the separator after %s", (input, expected) => {
		const terminated = terminateIdentifier(input);
		expect(terminated).toBe(expected);
		expect(unescapeIdentifier(`${terminated} next`)).toBe(
			`${unescapeIdentifier(input)} next`
		);
	});

	it("trims only the whitespace CSS skips", () => {
		expect(trimCssWhiteSpace(" \t\na\n\f ")).toBe("a");
		expect(trimCssWhiteSpace("   ")).toBe("");
		// U+00A0 is an ident code point, not whitespace.
		expect(trimCssWhiteSpace(" x ")).toBe(" x ");
		expect(trimCssWhiteSpace("ab")).toBe("ab");
	});

	it("matches a source range against a literal", () => {
		expect(rangeEquals("a{color}", 2, 7, "color")).toBe(true);
		expect(rangeEquals("a{Color}", 2, 7, "color")).toBe(false);
		expect(rangeEquals("a{color}", 2, 6, "color")).toBe(false);
		expect(rangeAsciiCaseInsensitiveMatch("@MeDiA x", 1, 6, "media")).toBe(
			true
		);
		expect(rangeAsciiCaseInsensitiveMatch("@medic x", 1, 6, "media")).toBe(
			false
		);
		expect(rangeAsciiCaseInsensitiveMatch("@media x", 1, 7, "media")).toBe(
			false
		);
	});

	it("lowercases a string only where it can change", () => {
		const plain = "color";
		expect(toLowerCaseIfNeeded(plain)).toBe(plain);
		expect(toLowerCaseIfNeeded("COLOR")).toBe("color");
		expect(toLowerCaseIfNeeded("Été")).toBe("été");
	});

	it("folds only the ASCII letters of a name, and not one with an escape", () => {
		expect(asciiLowercaseName("color")).toBe("color");
		expect(asciiLowercaseName("BackGround")).toBe("background");
		// CSS matches names ASCII case-insensitively, so `É` stays as written.
		expect(asciiLowercaseName("ÉA")).toBe("Éa");
		expect(asciiLowercaseName("\\47 Rid")).toBe("\\47 Rid");
	});

	it("recognizes a dashed ident and a plain identifier", () => {
		expect(isDashedIdentifier("--x")).toBe(true);
		expect(isDashedIdentifier("--")).toBe(false);
		expect(isDashedIdentifier("-x")).toBe(false);
		expect(isSimpleIdentifier("foo-bar")).toBe(true);
		expect(isSimpleIdentifier("-foo")).toBe(true);
		expect(isSimpleIdentifier("1a")).toBe(false);
		expect(isSimpleIdentifier("a b")).toBe(false);
		expect(isSimpleIdentifier("a\\62")).toBe(false);
	});

	it("steps over an escape from its backslash", () => {
		// A hex escape takes up to six digits and one whitespace after them.
		expect(skipEscape("\\41 b", 0)).toBe(4);
		expect(skipEscape("a\\x", 1)).toBe(3);
		expect(skipEscape("\\", 0)).toBe(1);
	});
});
