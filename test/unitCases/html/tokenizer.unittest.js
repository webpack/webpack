"use strict";

const fs = require("fs");
const { fixture } = require("../../helpers/fixture");

const {
	Quote,
	asciiLowercase,
	escapeAttribute,
	escapeText,
	parseHtml,
	stripAsciiWhitespace,
	tokenize
} = require("../../../lib/html/syntax-parser");

const DOUBLE = '"'.charCodeAt(0);
const APOSTROPHE = "'".charCodeAt(0);

// Each fixture's tokens and errors are in `invariants.unittest.js`'s snapshot;
// these hold what callbacks answer, the helpers and the state left behind.
describe("tokenize", () => {
	/**
	 * @param {string} name a fixture
	 * @param {(end: number, count: number) => number} next where reading goes on after an open tag, by its end and how many came before
	 * @returns {string[]} each tag it reads, a close one behind `/`
	 */
	const tags = (name, next) => {
		/** @type {string[]} */
		const out = [];
		tokenize(fixture("html", name), 0, {
			openTag: (input, start, end, nameStart, nameEnd) =>
				next(end, out.push(input.slice(nameStart, nameEnd)) - 1),
			closeTag: (input, start, end, nameStart, nameEnd) => {
				out.push(`/${input.slice(nameStart, nameEnd)}`);
				return end;
			},
			attribute: (input, nameStart, nameEnd, start, end, quote) => {
				if (start === -1) return nameEnd;
				return quote === Quote.None ? end : end + 1;
			}
		});
		return out;
	};

	it("stays in the data state after an open tag whose callback skips ahead", () => {
		// The branch every `>` handler carries, one tag per state; `<script>` is
		// not read as script data then, so `</script>` is an ordinary close tag.
		expect(
			tags(
				"tokenize-coverage-state-machine-branches-open-tag-callback-returning-a-larger",
				(end) => end + 1
			)
		).toEqual("script /script a /a b /b c /c d /d e".split(" "));
		// The name scan stops on a NUL, so the state reads the `>` after it.
		expect(
			tags(
				"a-tag-whose-name-a-nul-interrupts-ends-at-the-the-tag-name-state-reads",
				(end, count) => (count === 0 ? end + 1 : end)
			)
		).toEqual(["a\0b", "/a\0b", "c\0"]);
	});

	const plain = "plain with spaces, <tags> and 'quotes'";

	it.each(
		/** @type {[string, number | undefined, boolean | undefined, string][]} */ ([
			[plain, undefined, undefined, plain],
			["", undefined, undefined, ""],
			["&", undefined, undefined, "&amp;"],
			['"a""', undefined, undefined, "&quot;a&quot;&quot;"],
			[
				"a&b\u00A0c\nd\re\"f'g<",
				undefined,
				undefined,
				"a&amp;b&nbsp;c&#10;d&#13;e&quot;f'g<"
			],
			// Only the quote that writes the value is escaped, on the fast path too.
			[
				"a&b\u00A0c\nd\re\"f'g",
				APOSTROPHE,
				undefined,
				'a&amp;b&nbsp;c&#10;d&#13;e"f&#39;g'
			],
			['say "hi"', APOSTROPHE, undefined, 'say "hi"'],
			// Minimal, on both paths: U+00A0 and an `&` no reference starts after.
			['c"d\u00A0e', DOUBLE, true, "c&quot;d\u00A0e"],
			["a\u00A0b", DOUBLE, true, "a\u00A0b"],
			["a\u00A0b", DOUBLE, undefined, "a&nbsp;b"],
			["&c &amp", DOUBLE, true, "&c &amp;amp"]
		])
	)(
		"escapes the attribute value %j for quote %s, minimal %s",
		(value, quote, minimal, expected) => {
			expect(escapeAttribute(value, quote, minimal)).toBe(expected);
		}
	);

	it.each([
		["plain \"text\" and 'quotes'", "plain \"text\" and 'quotes'"],
		["a & b < c > d\u00A0e\nf\rg", "a &amp; b &lt; c &gt; d&nbsp;e&#10;f&#13;g"]
	])("escapes the text %j", (text, expected) => {
		expect(escapeText(text)).toBe(expected);
	});

	it("labels every state's case with that state's number", () => {
		// The state switch has literal labels, so only a label's comment ties
		// it to the constant the transitions assign.
		const source = fs.readFileSync(
			require.resolve("../../../lib/html/syntax-tokenizer"),
			"utf8"
		);
		/**
		 * @param {RegExp} regexp a global pattern capturing a name and a number
		 * @param {number} name index of the group holding the name
		 * @returns {string[]} every match as `name = number`, sorted
		 */
		const pairs = (regexp, name) => {
			/** @type {string[]} */
			const found = [];
			for (let m = regexp.exec(source); m !== null; m = regexp.exec(source)) {
				found.push(`${m[name]} = ${m[3 - name]}`);
			}
			return found.sort();
		};
		const states = pairs(/^const (STATE_[A-Z_]+) = (\d+);$/gm, 1);
		const labels = pairs(/^\t+case (\d+): \/[/*] (STATE_[A-Z_]+)\b/gm, 2);
		expect(states).toHaveLength(80);
		expect(labels).toEqual(states);
	});

	it("takes the start offset and the callbacks as optional", () => {
		const source = fixture(
			"html",
			"tokenize-coverage-state-machine-branches-default-arguments-walks-with-no-pos"
		);
		expect(tokenize(source)).toBe(source.length);
	});

	it("reads a CDATA section with no comment callback", () => {
		/** @type {string[]} */
		const codes = [];
		const callbacks = {
			isForeign: () => true,
			/**
			 * @param {string} input source
			 * @param {string} code error code
			 * @returns {void}
			 */
			parseError: (input, code) => {
				codes.push(code);
			}
		};
		for (const name of ["3", "4"]) {
			const source = fixture(
				"html",
				`tokenize-content-modes-cdata-and-nul-arcs-cdata-sections-in-foreign-content-${name}`
			);
			expect(tokenize(source, 0, callbacks)).toBe(source.length);
		}
		expect(codes).toEqual([
			"eof-in-cdata",
			"unexpected-null-character",
			"unexpected-null-character"
		]);
	});

	it("releases the input when a handler throws", () => {
		const { S } = require("../../../lib/html/syntax-core");
		expect(() =>
			parseHtml(
				fixture(
					"html",
					"a-tag-whose-name-a-nul-interrupts-ends-at-the-the-tag-name-state-reads"
				),
				0,
				{
					parseError() {
						throw new Error("stop");
					}
				}
			)
		).toThrow("stop");
		expect(S._source).toBe("");
	});
});

describe("HtmlSyntax — Infra string helpers", () => {
	it("folds only ASCII letters", () => {
		expect(asciiLowercase("DIV")).toBe("div");
		// U+212A KELVIN SIGN is no ASCII letter, though `toLowerCase` maps it to `k`.
		expect(asciiLowercase("K")).toBe("K");
		const lower = "already lower";
		expect(asciiLowercase(lower)).toBe(lower);
	});

	it("strips ASCII whitespace but keeps NBSP", () => {
		expect(stripAsciiWhitespace(" \t\n x \f\r")).toBe("x");
		expect(stripAsciiWhitespace(" x ")).toBe(" x ");
	});
});
