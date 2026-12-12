"use strict";

/** @typedef {ReturnType<expect>} ExceptResult */
/** @typedef {(chunkId: string) => boolean} Matcher */

const compileBooleanMatcher = require("../../lib/util/compileBooleanMatcher");
const { itemsToRegexp } = compileBooleanMatcher;

describe("itemsToRegexp", () => {
	/**
	 * @param {string} name name
	 * @param {string | string[]} input input
	 * @param {(e: ExceptResult) => void} fn fn to test
	 */
	const expectCompiled = (name, input, fn) => {
		it(`should compile ${name}`, () => {
			const items = typeof input === "string" ? input.split(",") : input;
			const regexp = itemsToRegexp(items);
			const r = new RegExp(`^${regexp}$`);
			for (const item of items) {
				expect(item).toMatch(r);
			}
			fn(expect(regexp));
		});
	};

	expect.addSnapshotSerializer({
		test() {
			return true;
		},
		/**
		 * @param {Parameters<import("pretty-format").OldPlugin["print"]>[0]} received the compiled regexp source
		 * @returns {string} result
		 */
		print(received) {
			return String(received);
		}
	});

	expectCompiled("basic", ["abc", "def", "123", "45", "6"], (e) =>
		e.toMatchInlineSnapshot("(123|45|6|abc|def)")
	);

	expectCompiled("single chars", ["a", "b", "c", "1", "2", "3"], (e) =>
		e.toMatchInlineSnapshot("[1-3a-c]")
	);

	expectCompiled("single chars with ranges", ["1", "2", "3", "4", "a"], (e) =>
		e.toMatchInlineSnapshot("[1-4a]")
	);

	expectCompiled(
		"single chars consecutive range",
		["a", "b", "c", "d", "e"],
		(e) => e.toMatchInlineSnapshot("[a-e]")
	);

	expectCompiled(
		"single chars multiple ranges",
		["1", "2", "3", "a", "b", "c", "x", "y", "z"],
		(e) => e.toMatchInlineSnapshot("[1-3a-cx-z]")
	);

	expectCompiled(
		"single chars with gaps",
		["a", "c", "e", "g"],
		// cspell:ignore aceg
		(e) => e.toMatchInlineSnapshot("[aceg]")
	);

	expectCompiled(
		"single chars mixed ranges and singles",
		["1", "2", "3", "5", "7", "8", "9"],
		(e) => e.toMatchInlineSnapshot("[1-357-9]")
	);

	expectCompiled(
		"prefixes",
		["ab1", "ab2", "ab3", "ab4", "de5", "de6", "de7", "ef8", "ef9", "gh0"],
		(e) => e.toMatchInlineSnapshot("(ab[1-4]|de[5-7]|ef[89]|gh0)")
	);

	expectCompiled("short prefixes", "a,ab", (e) =>
		e.toMatchInlineSnapshot("a(|b)")
	);

	expectCompiled(
		"nested prefixes",
		["a", "ab", "abc", "abcd", "abcde", "abcdef"],
		(e) => e.toMatchInlineSnapshot("a(b(c(d(|e|ef)|)|)|)")
	);

	expectCompiled("suffixes", "a1,b1,c1,d1,e1,a2,b2,c2", (e) =>
		e.toMatchInlineSnapshot("([a-e]1|[a-c]2)")
	);

	expectCompiled(
		"common prod",
		"674,542,965,12,942,483,445,943,423,995,434,122,995,248,432,165,436,86,435,221",
		(e) =>
			e.toMatchInlineSnapshot(
				"(1(2|22|65)|4(3[24-6]|23|45|83)|9(42|43|65|95)|221|248|542|674|86)"
			)
	);

	expectCompiled(
		"long strings",
		[
			"./path/to/file.js",
			"./path/to/file.mjs",
			"./path/to/other-file.js",
			"./path/to/directory/with/file.js",
			"./path/to/directory/with/file.json",
			"./path/to/directory/with/file.css",
			"./path/to/directory/with/module.css",
			"webpack/runtime/module"
		],
		(e) =>
			e.toMatchInlineSnapshot(
				"(\\.\\/path\\/to\\/(directory\\/with\\/(file\\.(js(|on)|css)|module\\.css)|file\\.(|m)js|other\\-file\\.js)|webpack\\/runtime\\/module)"
			)
	);

	expectCompiled(
		"prefix and suffix overlap",
		[
			"webpack_sharing_consume_default_react_react",
			"webpack_sharing_consume_default_classnames_classnames-webpack_sharing_consume_default_react_react"
		],
		(e) =>
			e.toMatchInlineSnapshot(
				"webpack_sharing_consume_default_(|classnames_classnames\\-webpack_sharing_consume_default_)react_react"
			)
	);

	expectCompiled(
		"line terminators",
		["a\nb", "a\nc", "a\rd", "a\u2028e", "a\u2029f"],
		(e) => e.toMatchInlineSnapshot(`a(\\nb|\\nc|\\rd|\\u2028e|\\u2029f)`)
	);

	expectCompiled(
		"line terminators single chars",
		["\n", "\r", "\u2028", "\u2029"],
		(e) => e.toMatchInlineSnapshot("[\\n\\r\\u2028\\u2029]")
	);
});

describe("compileBooleanMatcher", () => {
	it("should quote non-finite numeric strings like NaN and Infinity", () => {
		const positive = compileBooleanMatcher({ NaN: true, other: false });
		expect(typeof positive).toBe("function");
		if (typeof positive !== "function") return;
		expect(positive("chunkId")).toBe('"NaN" == chunkId');
		expect(
			/** @type {Matcher} */ (
				new Function("chunkId", `return ${positive("chunkId")}`)
			)("NaN")
		).toBe(true);

		const negative = compileBooleanMatcher.fromLists(
			["other1", "other2"],
			["NaN"]
		);
		expect(negative("chunkId")).toBe('"NaN" != chunkId');
		expect(
			/** @type {Matcher} */ (
				new Function("chunkId", `return ${negative("chunkId")}`)
			)("NaN")
		).toBe(false);

		const inf = compileBooleanMatcher({ Infinity: true, other: false });
		expect(typeof inf).toBe("function");
		if (typeof inf !== "function") return;
		expect(inf("chunkId")).toBe('"Infinity" == chunkId');

		const negInf = compileBooleanMatcher({ "-Infinity": true, other: false });
		expect(typeof negInf).toBe("function");
		if (typeof negInf !== "function") return;
		expect(negInf("chunkId")).toBe('"-Infinity" == chunkId');

		const num = compileBooleanMatcher({ 42: true, other: false });
		expect(typeof num).toBe("function");
		if (typeof num !== "function") return;
		expect(num("chunkId")).toBe("42 == chunkId");
	});

	it("should compare as strings where another item reads as the same number", () => {
		/**
		 * Runs a matcher's code against a chunk id, which is a number for numeric ids.
		 * @param {string} code the matcher's code
		 * @param {string | number} value the chunk id
		 * @returns {boolean} whether the matcher matches it
		 */
		const evaluate = (code, value) =>
			/** @type {(chunkId: string | number) => boolean} */ (
				new Function("chunkId", `return ${code}`)
			)(value);

		const positive = compileBooleanMatcher.fromLists(["0"], ["00"]);
		expect(positive("chunkId")).toBe('"0" == chunkId + ""');
		expect(evaluate(positive("chunkId"), 0)).toBe(true);
		expect(evaluate(positive("chunkId"), "00")).toBe(false);

		const exponent = compileBooleanMatcher.fromLists(["1e1"], ["10"]);
		expect(evaluate(exponent("chunkId"), "1e1")).toBe(true);
		expect(evaluate(exponent("chunkId"), 10)).toBe(false);

		const negative = compileBooleanMatcher.fromLists(["00", "1"], ["0"]);
		expect(negative("chunkId")).toBe('"0" != chunkId + ""');
		expect(evaluate(negative("chunkId"), "00")).toBe(true);
		expect(evaluate(negative("chunkId"), 0)).toBe(false);

		const unrelated = compileBooleanMatcher.fromLists(["0"], ["1"]);
		expect(unrelated("chunkId")).toBe("0 == chunkId");
	});

	it("should escape line terminators in regular expressions", () => {
		const positive = compileBooleanMatcher({
			"a\nb": true,
			"a\nc": true,
			"a\nd": true,
			other1: false,
			other2: false,
			other3: false,
			other4: false
		});
		expect(typeof positive).toBe("function");
		if (typeof positive !== "function") return;
		const code = positive("chunkId");
		expect(code).toBe("/^a\\n[b-d]$/.test(chunkId)");
		const fn = /** @type {Matcher} */ (
			new Function("chunkId", `return ${code}`)
		);
		expect(fn("a\nb")).toBe(true);
		expect(fn("a\nc")).toBe(true);
		expect(fn("a\nd")).toBe(true);
		expect(fn("a\ne")).toBe(false);
		expect(fn("other1")).toBe(false);

		const lineTerminatorsInCharClass = compileBooleanMatcher.fromLists(
			["\n", "\r", "\u2028", "\u2029"],
			["foo123", "bar456", "baz789"]
		);
		const charClassCode = lineTerminatorsInCharClass("chunkId");
		expect(charClassCode).toBe("/^[\\n\\r\\u2028\\u2029]$/.test(chunkId)");
		const charClassFn = /** @type {Matcher} */ (
			new Function("chunkId", `return ${charClassCode}`)
		);
		expect(charClassFn("\n")).toBe(true);
		expect(charClassFn("\r")).toBe(true);
		expect(charClassFn("\u2028")).toBe(true);
		expect(charClassFn("\u2029")).toBe(true);
		expect(charClassFn("foo123")).toBe(false);

		const negativeWithLineTerminators = compileBooleanMatcher.fromLists(
			["foo123", "bar456", "baz789"],
			["\n", "\r", "\u2028", "\u2029"]
		);
		const negCode = negativeWithLineTerminators("chunkId");
		expect(negCode).toBe("!/^[\\n\\r\\u2028\\u2029]$/.test(chunkId)");
		const negFn = /** @type {Matcher} */ (
			new Function("chunkId", `return ${negCode}`)
		);
		expect(negFn("\n")).toBe(false);
		expect(negFn("\r")).toBe(false);
		expect(negFn("\u2028")).toBe(false);
		expect(negFn("\u2029")).toBe(false);
		expect(negFn("foo123")).toBe(true);
	});
});
