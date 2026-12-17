"use strict";

const { fixture, fixtures } = require("../../helpers/fixture");
const supportsOptionalChaining = require("../../helpers/supportsOptionalChaining");

/** @typedef {import("../../../tooling/compare-js-tools").AstValue} AstValue */
/** @typedef {import("../../../tooling/compare-js-tools").AstNode} AstNode */
/** @typedef {import("../../../lib/fs/fs").JsonValue} JsonValue */
/** @typedef {{ type: { label: string }, value: AstValue, start: number, end: number, loc?: import("acorn").SourceLocation, range?: [number, number] }} TokenLike */
/** @typedef {string | number | boolean | null | undefined | import("acorn").Comment[] | TokenLike[] | ((...args: never[]) => void)} OptionValue an option acorn's suite or a run hands a parser */
/** @typedef {Record<string, OptionValue>} Options */
/** @typedef {Options & { ecmaVersion: import("acorn").ecmaVersion }} CaseOptions the options a corpus case parses with, its edition always named */
/** @typedef {{ file: string, code: string, options: CaseOptions, commonjs?: false, error?: string }} Corpus */
/** @typedef {{ file: string, code: string, options?: Options, error?: string }} RecordedCase */
/** @typedef {{ case: string, file: string, at: string, ours: string, acorn: string }} TreeDifference */
/** @typedef {{ case: string, file: string, webpack: string, acorn: string }} VerdictDifference */
/** @typedef {typeof import("../../../lib/javascript/syntax-parser")} ParserExports */
/** @typedef {Partial<import("../../../lib/javascript/syntax-parser").Options>} PortOptions */
/** @typedef {import("../../../lib/javascript/syntax-parser").EstreeSource} EstreeNode */
/** @typedef {import("../../../lib/javascript/syntax-parser").TreeValue} TreeValue */
/** @typedef {import("estree").SimpleCallExpression & { range?: [number, number] }} Call */
/** @typedef {ArrayBuffer & { transfer?: (length?: number) => ArrayBuffer }} TransferableBuffer an `ArrayBuffer`, whose `transfer` older runtimes lack */
/** @typedef {import("../../../lib/javascript/syntax-parser").ParserOptions} ParserOptions */
/** @typedef {import("../../../lib/javascript/syntax-parser").CollectedComment} CollectedComment */
/** @typedef {import("../../helpers/javascriptParse").EstreeParseOptions} EstreeParseOptions */
/** @typedef {import("../../helpers/javascriptParse").AcornComment} AcornComment */
/** @typedef {{ loc?: import("acorn").SourceLocation | import("../../../lib/javascript/syntax-parser").ParserSourceLocation | null }[]} LocatedList tokens or comments, each where it stands */
/**
 * A parsed node whose children may already stand as the ids they were written as.
 * @typedef {EstreeNode} WrittenNode
 */

// cspell:ignore ypeof averyvery ahri aafom Unsyntactic
// cspell:ignore Grek Kawi Mundari Garay Todhri Keycap aeiou gimsuyd dgimsvy
/* eslint-disable no-template-curly-in-string */

const fs = require("fs");
const os = require("os");
const path = require("path");
const acorn = require("acorn");
const JavascriptParser = require("../../../lib/javascript/JavascriptParser");
const { estree, parse, plain } = require("../../helpers/javascriptParse");
const { Parser } = require("../../../lib/javascript/syntax-parser");

const {
	firstDifference,
	reportable
} = require("../../../tooling/compare-js-tools");

/**
 * @param {string} code source code the parser mapped
 * @returns {JavascriptParser} parser whose getLocation maps offsets in `code`
 */
const locationMapperFor = (code) => {
	const parser = new JavascriptParser("auto");
	parser._source = code;
	return parser;
};

describe("WebpackParser", () => {
	it("reports the lines and columns of tokens and comments", () => {
		const { WebpackParser } = require("../../../lib/javascript/syntax-parser");
		const source = fixture(
			"javascript",
			"webpack-parser-reports-the-lines-and-columns-of-tokens-and-comments"
		);
		/** @type {acorn.Token[]} */
		const acornTokens = [];
		/** @type {acorn.Comment[]} */
		const acornComments = [];
		acorn.parse(source, {
			ecmaVersion: "latest",
			locations: true,
			onToken: acornTokens,
			onComment: acornComments
		});
		const locations = (/** @type {LocatedList} */ list) =>
			plain(list.map((item) => item.loc));
		// a second parse of the same source counts its lines from the start again
		for (let parse = 0; parse < 2; parse++) {
			/** @type {import("../../../lib/javascript/syntax-parser").Token[]} */
			const tokens = [];
			/** @type {CollectedComment[]} */
			const comments = [];
			new WebpackParser(
				{
					ecmaVersion: "latest",
					locations: true,
					onToken: tokens,
					onComment: comments
				},
				source
			).parse();
			expect(locations(tokens)).toEqual(locations(acornTokens));
			expect(locations(comments)).toEqual(locations(acornComments));
		}
	});

	it("reports the lines and columns of tokens on one long line", () => {
		const { WebpackParser } = require("../../../lib/javascript/syntax-parser");
		const source = fixture(
			"javascript",
			"webpack-parser-reports-the-lines-and-columns-of-tokens-on-one-long-line"
		);
		/** @type {acorn.Token[]} */
		const acornTokens = [];
		/** @type {acorn.Comment[]} */
		const acornComments = [];
		acorn.parse(source, {
			ecmaVersion: "latest",
			locations: true,
			onToken: acornTokens,
			onComment: acornComments
		});
		/** @type {import("../../../lib/javascript/syntax-parser").Token[]} */
		const tokens = [];
		/** @type {CollectedComment[]} */
		const comments = [];
		// counts the characters read, which grows with the square of the line
		// when each position rescans the line from its start
		const { charCodeAt } = String.prototype;
		let reads = 0;
		/**
		 * @this {string}
		 * @param {number} index where to read
		 * @returns {number} the UTF-16 code unit there
		 */
		String.prototype.charCodeAt = function charCodeAtCounted(index) {
			reads++;
			return charCodeAt.call(this, index);
		};
		try {
			new WebpackParser(
				{
					ecmaVersion: "latest",
					locations: true,
					onToken: tokens,
					onComment: comments
				},
				source
			).parse();
		} finally {
			String.prototype.charCodeAt = charCodeAt;
		}
		expect(reads).toBeLessThan(source.length * 20);
		const last = (/** @type {LocatedList} */ list) =>
			plain(list[list.length - 1].loc);
		expect(tokens).toHaveLength(acornTokens.length);
		expect(last(tokens)).toEqual(last(acornTokens));
		expect(last(comments)).toEqual(last(acornComments));
	});

	it("reports the lines and columns of comments on many lines", () => {
		const source = fixture(
			"javascript",
			"webpack-parser-reports-the-lines-and-columns-of-comments-on-many-lines"
		);
		/** @type {acorn.Comment[]} */
		const acornComments = [];
		acorn.parse(source, {
			ecmaVersion: "latest",
			locations: true,
			onComment: acornComments
		});
		/** @type {AcornComment[]} */
		const comments = [];
		// counts the characters read, which grows with the square of the source
		// when each comment's position is counted from its start
		const { charCodeAt } = String.prototype;
		let reads = 0;
		/**
		 * @this {string}
		 * @param {number} index where to read
		 * @returns {number} the UTF-16 code unit there
		 */
		String.prototype.charCodeAt = function charCodeAtCounted(index) {
			reads++;
			return charCodeAt.call(this, index);
		};
		try {
			estree(source, {
				locations: true,
				onComment: comments
			});
		} finally {
			String.prototype.charCodeAt = charCodeAt;
		}
		expect(reads).toBeLessThan(source.length * 20);
		expect(plain(comments.map((comment) => comment.loc))).toEqual(
			plain(acornComments.map((comment) => comment.loc))
		);
	});

	describe("lazy comments", () => {
		it("should collect hashbang, line, block and html comments lazily", () => {
			const { comments } = parse(
				fixture(
					"javascript",
					"webpack-parser-lazy-comments-should-collect-hashbang-line-block-and-html"
				)
			);
			expect(comments.map((c) => [c.type, c.value])).toEqual([
				["Line", "/usr/bin/env node"],
				["Line", " line"],
				["Block", " block "],
				["Line", " html"]
			]);
			expect(comments[1].range).toEqual([20, 27]);
			// comments carry no `loc` — locations derive from offsets
			expect(comments[1].loc).toBeUndefined();
		});

		it("should memoize and accept explicit value writes", () => {
			const { comments } = parse(
				fixture(
					"javascript",
					"webpack-parser-lazy-comments-should-memoize-and-accept-explicit-value-writes"
				)
			);
			expect(comments[0].value).toBe(" abc");
			// memoized second read
			expect(comments[0].value).toBe(" abc");
			comments[0].value = "override";
			expect(comments[0].value).toBe("override");
			comments[0].range = [1, 2];
			expect(comments[0].range).toEqual([1, 2]);
		});

		it("should collect a hashbang as a comment", () => {
			const { comments } = parse(
				fixture(
					"javascript",
					"webpack-parser-lazy-comments-should-collect-a-hashbang-when-acorn-s-constructor"
				)
			);
			expect(comments.map((c) => [c.type, c.value, c.range])).toEqual([
				["Line", "/usr/bin/env node", [0, 19]]
			]);
		});

		it("should collect comments eagerly when ranges are off", () => {
			const { comments } = parse(
				fixture(
					"javascript",
					"webpack-parser-lazy-comments-should-collect-comments-eagerly-when-ranges-are-off"
				),
				{
					ranges: false
				}
			);
			expect(comments.map((c) => [c.type, c.value])).toEqual([
				["Line", " line"],
				["Block", " block "]
			]);
		});

		it("should map positions across CRLF, CR, LS and PS line breaks", () => {
			const code = fixture(
				"javascript",
				"webpack-parser-lazy-comments-should-map-positions-across-crlf-cr-ls-and-ps-line"
			);
			const { comments } = parse(code);
			const mapper = locationMapperFor(code);
			expect(
				comments.map(
					(c) =>
						/** @type {import("../../../lib/graph/Dependency").RealDependencyLocation} */
						(mapper.getLocation(c)).start
				)
			).toEqual([
				{ line: 1, column: 0 },
				{ line: 2, column: 0 },
				{ line: 3, column: 0 },
				{ line: 4, column: 0 },
				{ line: 5, column: 0 }
			]);
		});
	});

	describe("regexp fast path", () => {
		it("should build the literal value once", () => {
			const { ast } = parse(
				fixture(
					"javascript",
					"webpack-parser-regexp-fast-path-should-build-the-literal-value-once"
				)
			);
			const statement =
				/** @type {import("estree").ExpressionStatement} */
				(ast.body[0]);
			const assignment =
				/** @type {import("estree").AssignmentExpression} */
				(statement.expression);
			const literal =
				/** @type {import("estree").RegExpLiteral} */
				(assignment.right);
			expect(literal.regex).toEqual({ pattern: "a[/]b", flags: "gi" });
			expect(literal.value).toBeInstanceOf(RegExp);
			expect(/** @type {RegExp} */ (literal.value).source).toBe("a[/]b");
		});
	});

	describe("number fast path", () => {
		/**
		 * @param {string} code source
		 * @param {EstreeParseOptions=} options extra parse options
		 * @returns {import("estree").Literal} the sole declarator's literal init
		 */
		const literal = (code, options) => {
			const declaration =
				/** @type {import("estree").VariableDeclaration} */
				(parse(code, options).ast.body[0]);
			return /** @type {import("estree").Literal} */ (
				declaration.declarations[0].init
			);
		};

		it("should read radix, exponent, separator and bigint literals on the cold path", () => {
			expect(
				literal(
					fixture(
						"javascript",
						"webpack-parser-number-fast-path-should-read-radix-exponent-separator-and-bigint"
					)
				).value
			).toBe(31);
			expect(
				literal(
					fixture(
						"javascript",
						"webpack-parser-number-fast-path-should-read-radix-exponent-separator-and-bigint-2"
					)
				).value
			).toBe(15);
			expect(
				literal(
					fixture(
						"javascript",
						"webpack-parser-number-fast-path-should-read-radix-exponent-separator-and-bigint-3"
					)
				).value
			).toBe(5);
			expect(
				literal(
					fixture(
						"javascript",
						"webpack-parser-number-fast-path-should-read-radix-exponent-separator-and-bigint-4"
					)
				).value
			).toBe(1000);
			expect(
				literal(
					fixture(
						"javascript",
						"webpack-parser-number-fast-path-should-read-radix-exponent-separator-and-bigint-5"
					)
				).value
			).toBe(1000);
			expect(
				literal(
					fixture(
						"javascript",
						"webpack-parser-number-fast-path-should-read-radix-exponent-separator-and-bigint-6"
					)
				).value
			).toBe(1234567890123456);
			expect(
				typeof literal(
					fixture(
						"javascript",
						"webpack-parser-number-fast-path-should-read-radix-exponent-separator-and-bigint-7"
					)
				).value
			).toBe("bigint");
		});
	});

	describe("string fast path", () => {
		/**
		 * @param {string} code source
		 * @param {EstreeParseOptions=} options extra parse options
		 * @returns {import("estree").Literal} the sole declarator's literal init
		 */
		const literal = (code, options) => {
			const declaration =
				/** @type {import("estree").VariableDeclaration} */
				(parse(code, options).ast.body[0]);
			return /** @type {import("estree").Literal} */ (
				declaration.declarations[0].init
			);
		};

		it("should read plain strings on the fast path", () => {
			expect(
				literal(
					fixture(
						"javascript",
						"webpack-parser-string-fast-path-should-read-plain-strings-on-the-fast-path"
					)
				).value
			).toBe("abc");
			expect(
				literal(
					fixture(
						"javascript",
						"webpack-parser-string-fast-path-should-read-plain-strings-on-the-fast-path-2"
					)
				).value
			).toBe("abc");
			expect(
				literal(
					fixture(
						"javascript",
						"webpack-parser-string-fast-path-should-read-plain-strings-on-the-fast-path-3"
					)
				).value
			).toBe("");
			expect(
				literal(
					fixture(
						"javascript",
						"webpack-parser-string-fast-path-should-read-plain-strings-on-the-fast-path-4"
					)
				).value
			).toBe('it"s');
			const lit = literal(
				fixture(
					"javascript",
					"webpack-parser-string-fast-path-should-read-plain-strings-on-the-fast-path"
				)
			);
			expect(lit.raw).toBe('"abc"');
			expect(lit.range).toEqual([8, 13]);
		});
	});

	describe("automatic semicolon insertion", () => {
		/**
		 * @param {string} code source the parser maps
		 * @param {[number, number]} current current statement range
		 * @param {[number, number]=} prev previous statement range
		 * @returns {JavascriptParser} parser positioned in `current`
		 */
		const asiParserFor = (code, current, prev) => {
			const parser = new JavascriptParser("auto");
			parser._source = code;
			parser.statementPath = [{ type: "EmptyStatement", range: current }];
			if (prev) {
				parser.prevStatement = { type: "EmptyStatement", range: prev };
			}
			return parser;
		};

		it("should derive ASI positions from the source text", () => {
			// no real semicolon → end and (via prev) start are ASI positions
			const asi = asiParserFor(
				fixture(
					"javascript",
					"webpack-parser-automatic-semicolon-insertion-should-keep-splitting-statements-at"
				),
				[2, 3],
				[0, 1]
			);
			expect(asi.isAsiPosition(3)).toBe(true);
			expect(asi.isAsiPosition(2)).toBe(true);
			// a real semicolon terminates the statement → not an ASI position
			const term = asiParserFor("x;\ny;", [3, 5], [0, 2]);
			expect(term.isAsiPosition(5)).toBe(false);
			expect(term.isAsiPosition(3)).toBe(false);
			// a position that is neither statement boundary is never ASI
			expect(term.isAsiPosition(4)).toBe(false);
		});

		it("should honor set/unsetAsiPosition overrides over the source", () => {
			const term = asiParserFor("x;\ny;", [3, 5]);
			// force ASI even though a real semicolon is present
			term.setAsiPosition(5);
			expect(term.isAsiPosition(5)).toBe(true);
			const asi = asiParserFor(
				fixture(
					"javascript",
					"webpack-parser-automatic-semicolon-insertion-should-keep-splitting-statements-at"
				),
				[2, 3]
			);
			// force a real semicolon even though the source relies on ASI
			asi.unsetAsiPosition(3);
			expect(asi.isAsiPosition(3)).toBe(false);
		});

		it("should treat a comma-continued sequence element as non-ASI", () => {
			// the separator can trail whitespace, line and block comments
			for (const code of ["a,b", "a ,b", "a\t,b", "a//c\n,b", "a/* c */,b"]) {
				const parser = new JavascriptParser("auto");
				parser._source = code;
				expect(parser._isAsiPosition(1)).toBe(false);
			}
			// a genuine line break with no separator is an ASI position; a lone
			// slash (division) is a token, not a comment, so it stays ASI too
			for (const code of [
				fixture(
					"javascript",
					"webpack-parser-automatic-semicolon-insertion-should-keep-splitting-statements-at"
				),
				"a//c\nb",
				"a/* c */\nb",
				"a",
				"a/* c */",
				"a/b"
			]) {
				const parser = new JavascriptParser("auto");
				parser._source = code;
				expect(parser._isAsiPosition(1)).toBe(true);
			}
		});

		it("should look past a parenthesized element's trailing `)` for the separator", () => {
			// a parenthesized node's range excludes its wrapping parens, so the
			// `,`/`;` separator sits behind one or more `)` — still non-ASI. `pos`
			// is the end of the inner `a`, i.e. the first trailing `)`.
			for (const [code, pos] of [
				["(a),b", 2],
				["((a)),b", 3],
				["(a) ,b", 2],
				["(a);b", 2]
			]) {
				const parser = new JavascriptParser("auto");
				parser._source = /** @type {string} */ (code);
				expect(parser._isAsiPosition(/** @type {number} */ (pos))).toBe(false);
			}
		});

		it("should assume ASI when no source text is available", () => {
			const parser = new JavascriptParser("auto");
			parser.statementPath = [{ type: "EmptyStatement", range: [0, 1] }];
			expect(parser.isAsiPosition(1)).toBe(true);
		});

		it("should throw when queried outside of a statement", () => {
			const parser = new JavascriptParser("auto");
			parser.statementPath = [];
			expect(() => parser.isAsiPosition(0)).toThrow("Not in statement");
		});
	});

	describe("identifier word cache", () => {
		/**
		 * @param {string} code source
		 * @param {EstreeParseOptions=} options extra parse options
		 * @returns {string[]} every Identifier name in program order
		 */
		const names = (code, options) => {
			/** @type {string[]} */
			const found = [];
			JSON.stringify(parse(code, options).ast, (_key, value) => {
				if (value && value.type === "Identifier") found.push(value.name);
				return value;
			});
			return found;
		};

		it("should reclassify a cached word for a second keyword set", () => {
			// `abstract` is an ordinary name under a recent ecmaVersion and reserved
			// under ES3, so each parse retypes the slot the one before it typed
			const code = fixture(
				"javascript",
				"webpack-parser-identifier-word-cache-should-reclassify-a-cached-word-for-a"
			);
			expect(names(code)).toEqual(["abstract"]);
			expect(() =>
				parse(code, { ecmaVersion: 3, allowReserved: false })
			).toThrow(/'abstract' is reserved/);
			expect(names(code)).toEqual(["abstract"]);
		});
	});

	describe("statements", () => {
		it("should parse labeled statements through acorn's tail", () => {
			const { ast } = parse(
				fixture(
					"javascript",
					"webpack-parser-statements-should-parse-labeled-statements-through-acorn-s-tail"
				)
			);
			expect(ast.body.map((s) => s.type)).toEqual([
				"LabeledStatement",
				"LabeledStatement"
			]);
			const labeled = /** @type {import("estree").LabeledStatement} */ (
				ast.body[0]
			);
			expect(labeled.label.name).toBe("outer");
			expect(labeled.range).toEqual([0, 32]);
			expect(() =>
				parse(
					fixture(
						"javascript",
						"webpack-parser-statements-should-parse-labeled-statements-through-acorn-s-tail-2"
					)
				)
			).toThrow(/Unsyntactic break/);
		});
	});

	describe("binary expressions", () => {
		it("should climb operator precedence like acorn", () => {
			/**
			 * @param {string} code source
			 * @returns {import("estree").Expression} the sole expression
			 */
			const expression = (code) =>
				/** @type {import("estree").ExpressionStatement} */ (
					parse(code).ast.body[0]
				).expression;
			const sum = /** @type {import("estree").BinaryExpression} */ (
				expression(
					fixture(
						"javascript",
						"webpack-parser-binary-expressions-should-climb-operator-precedence-like-acorn"
					)
				)
			);
			// ((1 + (2 * 3)) - 4): the same-precedence loop keeps left-association
			expect(sum.operator).toBe("-");
			const add = /** @type {import("estree").BinaryExpression} */ (sum.left);
			expect(add.operator).toBe("+");
			expect(add.right.type).toBe("BinaryExpression");
			expect(sum.range).toEqual([0, 13]);
			const coalesce = /** @type {import("estree").LogicalExpression} */ (
				expression(
					fixture(
						"javascript",
						"webpack-parser-binary-expressions-should-climb-operator-precedence-like-acorn-2"
					)
				)
			);
			expect(coalesce.operator).toBe("??");
			expect(coalesce.left.type).toBe("LogicalExpression");
			const exponent = /** @type {import("estree").BinaryExpression} */ (
				expression(
					fixture(
						"javascript",
						"webpack-parser-binary-expressions-should-climb-operator-precedence-like-acorn-3"
					)
				)
			);
			// `**` is right-associative via the recursive right-side climb
			expect(exponent.right.type).toBe("BinaryExpression");
		});
	});

	describe("expressions, spreads and parameter checks", () => {
		it("should parse comma sequences and spreads with ranges", () => {
			const { ast } = parse(
				fixture(
					"javascript",
					"webpack-parser-expressions-spreads-and-parameter-checks-should-parse-comma"
				)
			);
			const sequence =
				/** @type {import("estree").SequenceExpression} */
				(
					/** @type {import("estree").ExpressionStatement} */ (ast.body[0])
						.expression
				);
			expect(sequence.type).toBe("SequenceExpression");
			expect(sequence.expressions).toHaveLength(3);
			expect(sequence.range).toEqual([0, 7]);
			const call =
				/** @type {import("estree").CallExpression} */
				(
					/** @type {import("estree").ExpressionStatement} */ (ast.body[1])
						.expression
				);
			expect(call.arguments[0].type).toBe("SpreadElement");
			expect(call.arguments[0].range).toEqual([11, 18]);
			expect(
				parse(
					fixture(
						"javascript",
						"webpack-parser-expressions-spreads-and-parameter-checks-should-parse-comma-2"
					),
					{ ranges: false }
				).ast
			).toBeDefined();
		});

		it("should report stack overflow on pathological nesting like acorn", () => {
			expect(() =>
				parse(
					fixture(
						"javascript",
						"webpack-parser-expressions-spreads-and-parameter-checks-should-report-stack"
					)
				)
			).toThrow(/Not enough stack space to parse input/);
			// statements alone nest past any expression's own catch
			expect(() =>
				parse(
					fixture(
						"javascript",
						"webpack-parser-expressions-spreads-and-parameter-checks-should-report-stack-2"
					)
				)
			).toThrow(/Not enough stack space to parse input/);
		});
	});

	describe("punctuator fast path", () => {
		it("should keep ranges aligned across punctuator-dense code", () => {
			const { ast } = parse(
				fixture(
					"javascript",
					"webpack-parser-punctuator-fast-path-should-keep-ranges-aligned-across-punctuator"
				)
			);
			const { range } = ast.body[0];
			expect(range).toEqual([0, 7]);
		});
	});

	describe("owned operator scanner", () => {
		/**
		 * @param {string} code source with one expression statement
		 * @returns {string} the expression's operator
		 */
		const op = (code) =>
			/** @type {import("estree").BinaryExpression} */ (
				/** @type {import("estree").ExpressionStatement} */ (
					parse(code).ast.body[0]
				).expression
			).operator;

		it("should keep single-char tails for direct getTokenFromCode calls", () => {
			// unreachable from the dispatch fast path (nextToken finishes plain
			// `=`/`.` itself) but part of the getTokenFromCode contract
			const { tokTypes } = require("../../../lib/javascript/syntax-parser");
			const {
				WebpackParser
			} = require("../../../lib/javascript/syntax-parser");

			const source = fixture(
				"javascript",
				"webpack-parser-owned-operator-scanner-should-keep-single-char-tails-for-direct"
			);
			const parser = new WebpackParser({ ecmaVersion: "latest" }, source);
			parser.getTokenFromCode(61);
			expect(parser.type).toBe(tokTypes.eq);
			expect(parser.value).toBe("=");
			parser.pos = 2;
			parser.getTokenFromCode(46);
			expect(parser.type).toBe(tokTypes.dot);
		});

		it("should read the inlined HTML comment forms", () => {
			// `<!--` opens a line comment in script mode only
			const script = parse(
				fixture(
					"javascript",
					"webpack-parser-owned-operator-scanner-should-read-the-inlined-html-comment-forms"
				)
			);
			expect(script.comments.map((c) => c.value)).toEqual(["y"]);
			const module_ = parse(
				fixture(
					"javascript",
					"webpack-parser-owned-operator-scanner-should-read-the-inlined-html-comment-forms-2"
				),
				{ sourceType: "module" }
			);
			expect(module_.comments).toHaveLength(0);
			// `-->` after a line break is a comment; `a-->b` stays `(a--) > b`
			const close = parse(
				fixture(
					"javascript",
					"webpack-parser-owned-operator-scanner-should-read-the-inlined-html-comment-forms-3"
				)
			);
			expect(close.comments.map((c) => c.value)).toEqual([" rest"]);
			expect(
				op(
					fixture(
						"javascript",
						"webpack-parser-owned-operator-scanner-should-read-the-inlined-html-comment-forms-4"
					)
				)
			).toBe(">");
		});

		it("should keep where a module reads `<!--` as operators", () => {
			const source = fixture(
				"javascript",
				"webpack-parser-owned-operator-scanner-should-keep-where-a-module-reads-html-open-as-operators"
			);
			for (const type of /** @type {("module" | "auto")[]} */ ([
				"module",
				"auto"
			])) {
				const { tree } = JavascriptParser._parseTree(source, type, false);
				expect(tree.htmlOpensAsOperators()).toEqual([30, 43]);
				tree.release();
			}
			expect(() =>
				estree(source, { ecmaVersion: "latest", sourceType: "module" })
			).not.toThrow();
			// a script, as the fallback of `auto` reads it, takes a comment there
			const fallback = JavascriptParser._parseTree(
				fixture(
					"javascript",
					"webpack-parser-owned-operator-scanner-should-keep-where-a-module-reads-html-open-as-operators-2"
				),
				"auto",
				false
			);
			expect(fallback.tree.htmlOpensAsOperators()).toEqual([]);
			expect(fallback.comments.map((comment) => comment.value)).toEqual(["b"]);
			fallback.tree.release();
		});
	});

	describe("auto source type module->script fallback", () => {
		const { WebpackParser } = require("../../../lib/javascript/syntax-parser");

		/**
		 * The retry as a script after a failed module parse is the parser's own, so
		 * this block alone goes through it rather than the syntax parser.
		 * @param {string} code source
		 * @returns {{ ast: import("../../../lib/javascript/JavascriptParser").ParseResult["ast"] }} the program
		 */
		const parseThroughJavascriptParser = (code) => {
			const { tree, program } = JavascriptParser._parseTree(
				code,
				"auto",
				false
			);
			/**
			 * @param {AstValue} value a lazy node, a list of them or a value
			 * @returns {AstValue} the same as plain own properties, inherited fields included
			 */
			const copy = (value) => {
				if (Array.isArray(value)) return value.map(copy);
				if (value === null || typeof value !== "object") return value;
				if (value instanceof RegExp) return value;
				const node = /** @type {AstNode} */ (value);
				/** @type {AstNode} */
				const out = {};
				// a lazy node's child fields are enumerable getters on its prototype
				// eslint-disable-next-line guard-for-in
				for (const key in node) {
					out[key] = copy(node[key]);
				}
				return out;
			};
			const ast = copy(tree.estree(program));
			tree.release();
			return {
				ast: /** @type {import("../../../lib/javascript/JavascriptParser").ParseResult["ast"]} */ (
					ast
				)
			};
		};

		/**
		 * @param {string} code source
		 * @returns {{ ast: import("../../../lib/javascript/JavascriptParser").ParseResult["ast"], parses: number }} result and parse count
		 */
		const parseAuto = (code) => {
			const spy = jest.spyOn(WebpackParser.prototype, "parse");
			try {
				const { ast } = parseThroughJavascriptParser(code);
				return { ast, parses: spy.mock.calls.length };
			} finally {
				spy.mockRestore();
			}
		};

		it("should downgrade a top-level return in a single parse (fast path)", () => {
			const { ast, parses } = parseAuto(
				fixture(
					"javascript",
					"webpack-parser-auto-source-type-module-script-fallback-should-downgrade-a-top"
				)
			);
			expect(parses).toBe(1);
			expect(ast.sourceType).toBe("script");
			expect(ast.body[0].type).toBe("IfStatement");
		});

		it("should downgrade a bare top-level return", () => {
			const { ast, parses } = parseAuto(
				fixture(
					"javascript",
					"webpack-parser-statements-should-parse-if-else-chains-and-returns-on-the-fast-2"
				)
			);
			expect(parses).toBe(1);
			expect(ast.body[0].type).toBe("ReturnStatement");
		});

		it("should read the whole source as a script where the module parse fails", () => {
			const {
				parseProgram,
				takeParsedTree
			} = require("../../../lib/javascript/syntax-parser");
			const name =
				"webpack-parser-auto-source-type-module-script-fallback-should-read-a-script-the-module-parse-fails";
			for (const [suffix, comment] of [
				["", " comment"],
				// `<!--` read as operators leaves no script to turn into in place
				["-2", "value"]
			]) {
				/** @type {CollectedComment[]} */
				const comments = [];
				const program = /** @type {number} */ (
					parseProgram(fixture("javascript", `${name}${suffix}`), 0, {
						sourceType: "auto",
						comments
					})
				);
				const tree =
					/** @type {import("../../../lib/javascript/syntax-parser").SyntaxTree} */ (
						takeParsedTree()
					);
				expect(
					/** @type {import("estree").Program} */ (tree.estree(program))
						.sourceType
				).toBe("script");
				expect(comments.map((item) => item.value)).toEqual([comment]);
				tree.release();
			}
			// where both fail, the module parse's error is the one thrown
			expect(() =>
				parseProgram(fixture("javascript", `${name}-3`), 0, {
					sourceType: "auto"
				})
			).toThrow("Unexpected token (2:0)");
			const source = fixture("javascript", name);
			const {
				toEstreeObject
			} = require("../../../lib/javascript/syntax-parser");
			expect(
				/** @type {import("estree").Program} */ (
					toEstreeObject(
						/** @type {number} */ (
							parseProgram(source, 0, { sourceType: "auto" })
						)
					)
				).sourceType
			).toBe("script");
			expect(() =>
				parseProgram(source, 0, { sourceType: "auto", scopes: true })
			).not.toThrow();
			// a parse-error callback is told of the module parse's error instead
			const parseError = jest.fn();
			expect(
				parseProgram(source, 0, { sourceType: "auto", parseError })
			).toBeUndefined();
			expect(parseError).toHaveBeenCalledTimes(1);
		});

		it("should report a script read after a failed module parse once", () => {
			const {
				parseProgram,
				takeParsedTree
			} = require("../../../lib/javascript/syntax-parser");
			const source = fixture(
				"javascript",
				"webpack-parser-auto-source-type-module-script-fallback-should-read-a-script-the-module-parse-fails-4"
			);
			/** @type {CollectedComment[]} */
			const comments = [];
			/** @type {import("../../../lib/javascript/syntax-parser").Token[]} */
			const tokens = [];
			parseProgram(source, 0, {
				sourceType: "auto",
				onComment: comments,
				onToken: tokens
			});
			/** @type {import("../../../lib/javascript/syntax-parser").SyntaxTree} */ (
				takeParsedTree()
			).release();
			expect(comments.map((comment) => comment.value)).toEqual([
				" lead ",
				" comment"
			]);
			expect(tokens.filter((token) => token.value === "first")).toHaveLength(1);
			// a callback is told of each token as read, which no retry could take back
			const onComment = jest.fn();
			expect(() =>
				parseProgram(source, 0, { sourceType: "auto", onComment })
			).toThrow("Unexpected token (1:26)");
			expect(onComment).toHaveBeenCalledTimes(1);
			for (const name of [
				"onToken",
				"onTokenRead",
				"onInsertedSemicolon",
				"onTrailingComma"
			]) {
				expect(() =>
					parseProgram(source, 0, { sourceType: "auto", [name]: () => {} })
				).toThrow("Unexpected token (1:26)");
			}
			// an error a callback throws is no syntax error to read past
			const valid = fixture(
				"javascript",
				"webpack-parser-auto-source-type-module-script-fallback-should-report-a-script-read-after-a-failed"
			);
			const thrown = new Error("from a callback");
			let reads = 0;
			expect(() =>
				parseProgram(valid, 0, {
					sourceType: "auto",
					onTokenRead: () => {
						if (reads++ === 0) throw thrown;
					}
				})
			).toThrow(thrown);
			expect(reads).toBe(1);
			const syntaxError = new SyntaxError("from a callback");
			expect(() =>
				parseProgram(valid, 0, {
					sourceType: "auto",
					onComment: [],
					onToken: () => {
						throw syntaxError;
					}
				})
			).toThrow(syntaxError);
		});

		it("should produce the same AST as an explicit script parse", () => {
			const code = fixture(
				"javascript",
				"webpack-parser-auto-source-type-module-script-fallback-should-produce-the-same"
			);
			const strip = (/** @type {AstValue} */ node) =>
				JSON.stringify(node, (k, v) =>
					k === "loc" || k === "start" || k === "end" || k === "range"
						? undefined
						: v
				);
			// equal by value: the tree's objects list their fields in another order
			/** @type {JsonValue} */
			const auto = JSON.parse(strip(parseAuto(code).ast));
			expect(auto).toEqual(
				JSON.parse(strip(parse(code, { sourceType: "script" }).ast))
			);
		});

		it("should single-parse a top-level return past an async function's await", () => {
			// the await is function-scoped, not module syntax, so the downgrade still applies
			const { parses, ast } = parseAuto(
				fixture(
					"javascript",
					"webpack-parser-auto-source-type-module-script-fallback-should-single-parse-a-top"
				)
			);
			expect(parses).toBe(1);
			expect(ast.sourceType).toBe("script");
		});

		it("should keep esm a single module parse", () => {
			const { ast, parses } = parseAuto(
				fixture(
					"javascript",
					"webpack-parser-auto-source-type-module-script-fallback-should-keep-esm-a-single"
				)
			);
			expect(parses).toBe(1);
			expect(ast.sourceType).toBe("module");
			expect(ast.body[0].type).toBe("ExportNamedDeclaration");
		});

		it.each([
			[
				fixture(
					"javascript",
					"webpack-parser-auto-source-type-module-script-fallback-should-not-downgrade-when"
				),
				"import"
			],
			[
				fixture(
					"javascript",
					"webpack-parser-auto-source-type-module-script-fallback-should-not-downgrade-when-2"
				),
				"export"
			],
			[
				fixture(
					"javascript",
					"webpack-parser-auto-source-type-module-script-fallback-should-not-downgrade-when-3"
				),
				"top-level await"
			],
			[
				fixture(
					"javascript",
					"webpack-parser-auto-source-type-module-script-fallback-should-not-downgrade-when-4"
				),
				fixture(
					"javascript",
					"acorn-corpus-the-parser-a-build-runs-builds-acorn-s-tree-as-acorn-s-own-suite"
				)
			]
		])(
			"should not downgrade when %s precedes the return (module syntax seen)",
			(code) => {
				const spy = jest.spyOn(WebpackParser.prototype, "parse");
				expect(() => parseThroughJavascriptParser(code)).toThrow(
					/'return' outside of function/
				);
				const parses = spy.mock.calls.length;
				spy.mockRestore();
				// module syntax before the return blocks the in-place downgrade, so
				// the outer double-parse still runs and re-throws the module error
				expect(parses).toBe(2);
			}
		);

		it("should not downgrade a return inside a class static block", () => {
			expect(() =>
				parseThroughJavascriptParser(
					fixture(
						"javascript",
						"webpack-parser-auto-source-type-module-script-fallback-should-not-downgrade-a"
					)
				)
			).toThrow(/'return' outside of function/);
		});

		it("should still fall back to script for strict-only syntax", () => {
			// `with` is not handled by the in-place switch; the outer retry covers it
			const { ast, parses } = parseAuto(
				fixture(
					"javascript",
					"webpack-parser-auto-source-type-module-script-fallback-should-still-fall-back-to"
				)
			);
			expect(parses).toBe(2);
			expect(ast.body[0].type).toBe("WithStatement");
		});
	});

	describe("import phases (owned defer/source parsing)", () => {
		it("should locate the `import` of import.meta when acorn tracks locations", () => {
			for (const importPhases of [true, false]) {
				const declaration =
					/** @type {import("estree").VariableDeclaration} */ (
						parse(
							fixture(
								"javascript",
								"webpack-parser-import-phases-owned-defer-source-parsing-should-keep-acorn-s"
							),
							{
								sourceType: "module",
								importPhases,
								locations: true
							}
						).ast.body[0]
					);
				const meta = /** @type {import("estree").MetaProperty} */ (
					declaration.declarations[0].init
				);
				expect(meta.meta.loc).toEqual({
					start: { line: 1, column: 10 },
					end: { line: 1, column: 16 }
				});
			}
		});

		it("should locate phase names and phased imports when acorn tracks locations", () => {
			/** @type {import("../../helpers/javascriptParse").EstreeParseOptions} */
			const options = {
				ecmaVersion: "latest",
				sourceType: "module",
				locations: true
			};
			// `defer` and `source` as default names are plain imports to acorn too
			const names = fixture(
				"javascript",
				"webpack-parser-import-phases-owned-defer-source-parsing-should-locate-phase"
			);
			expect(plain(estree(names, { ...options, importPhases: true }))).toEqual(
				plain(acorn.parse(names, /** @type {acorn.Options} */ (options)))
			);
			const program = estree(
				fixture(
					"javascript",
					"webpack-parser-import-phases-owned-defer-source-parsing-should-locate-phase-2"
				),
				{
					...options,
					importPhases: true
				}
			);
			expect(
				program.body.map((statement) => {
					const { expression } =
						/** @type {import("estree").ExpressionStatement} */ (statement);
					const call =
						expression.type === "AssignmentExpression"
							? expression.right
							: expression;
					return [call.type, call.loc];
				})
			).toEqual([
				[
					"ImportExpression",
					{ start: { line: 1, column: 4 }, end: { line: 1, column: 21 } }
				],
				[
					"ImportExpression",
					{ start: { line: 2, column: 0 }, end: { line: 2, column: 18 } }
				]
			]);
		});
	});
});

describe("WebpackParser fast paths", () => {
	const { WebpackParser } = require("../../../lib/javascript/syntax-parser");

	/** @type {import("../../../lib/javascript/syntax-parser").Options} */
	const lazyOptions = {
		ecmaVersion: "latest",
		sourceType: "script"
	};

	it.each([
		fixture(
			"javascript",
			"parser-reads-as-acorn-does-a-private-name-without-its-name"
		),
		fixture(
			"javascript",
			"parser-reads-as-acorn-does-an-object-s-computed-short-and-literal-keys"
		),
		fixture(
			"javascript",
			"parser-parses-like-acorn-for-every-program-as-script-latest-506"
		),
		fixture(
			"javascript",
			"parser-parses-like-acorn-for-every-program-as-script-latest-165"
		),
		fixture("javascript", "parser-reads-as-acorn-does-a-pattern-with-a-hole"),
		fixture(
			"javascript",
			"parser-reads-as-acorn-does-a-template-with-two-parts"
		),
		fixture(
			"javascript",
			"parser-reads-as-acorn-does-an-export-under-a-string-name"
		),
		fixture(
			"javascript",
			"parser-reads-as-acorn-does-proto-keys-that-do-not-clash"
		)
	])("reads %s as acorn does", (source) => {
		/**
		 * @template T
		 * @param {() => T} parse what reads it
		 * @returns {ReturnType<typeof plain> | string} the tree, or the message it was refused with
		 */
		const outcome = (parse) => {
			try {
				return plain(parse());
			} catch (err) {
				return /** @type {Error} */ (err).message;
			}
		};
		expect(outcome(() => estree(source, { sourceType: "module" }))).toEqual(
			outcome(() =>
				acorn.parse(source, { ecmaVersion: "latest", sourceType: "module" })
			)
		);
	});

	it("serves the strict-bind probe from the Set stand-in", () => {
		expect(() =>
			estree(
				fixture(
					"javascript",
					"webpack-parser-acorn-override-fast-path-gates-serves-the-strict-bind-probe-from"
				),
				{ sourceType: "module" }
			)
		).toThrow(/Assigning to eval in strict mode/);
	});

	describe("parenthesized expression lists", () => {
		/** @type {import("acorn").Options} */
		const referenceOptions = { ecmaVersion: "latest", sourceType: "script" };

		it("parses single parenthesized expressions like acorn", () => {
			const code = fixture(
				"javascript",
				"webpack-parser-acorn-override-fast-path-gates-parenthesized-expression-lists-25"
			);
			expect(
				firstDifference(
					estree(code),
					acorn.parse(code, referenceOptions),
					"program"
				)
			).toBeNull();
		});

		it.each([
			fixture(
				"javascript",
				"webpack-parser-acorn-override-fast-path-gates-parenthesized-expression-lists"
			),
			fixture(
				"javascript",
				"webpack-parser-acorn-override-fast-path-gates-parenthesized-expression-lists-2"
			),
			fixture(
				"javascript",
				"webpack-parser-acorn-override-fast-path-gates-parenthesized-expression-lists-3"
			),
			fixture(
				"javascript",
				"webpack-parser-acorn-override-fast-path-gates-parenthesized-expression-lists-4"
			),
			fixture(
				"javascript",
				"webpack-parser-acorn-override-fast-path-gates-parenthesized-expression-lists-5"
			),
			fixture(
				"javascript",
				"webpack-parser-acorn-override-fast-path-gates-parenthesized-expression-lists-6"
			),
			fixture(
				"javascript",
				"webpack-parser-acorn-override-fast-path-gates-parenthesized-expression-lists-7"
			),
			fixture(
				"javascript",
				"webpack-parser-acorn-override-fast-path-gates-parenthesized-expression-lists-8"
			),
			fixture(
				"javascript",
				"webpack-parser-acorn-override-fast-path-gates-parenthesized-expression-lists-9"
			),
			fixture(
				"javascript",
				"webpack-parser-acorn-override-fast-path-gates-parenthesized-expression-lists-10"
			),
			fixture(
				"javascript",
				"webpack-parser-acorn-override-fast-path-gates-parenthesized-expression-lists-11"
			),
			fixture(
				"javascript",
				"webpack-parser-acorn-override-fast-path-gates-parenthesized-expression-lists-12"
			)
		])("preserves the AST for %s", (code) => {
			for (const preserveParens of [false, true]) {
				expect(
					firstDifference(
						estree(code, { preserveParens }),
						acorn.parse(code, { ...referenceOptions, preserveParens }),
						"program"
					)
				).toBeNull();
			}
		});

		it.each([
			fixture(
				"javascript",
				"webpack-parser-acorn-override-fast-path-gates-parenthesized-expression-lists-13"
			),
			fixture(
				"javascript",
				"webpack-parser-acorn-override-fast-path-gates-parenthesized-expression-lists-14"
			),
			fixture(
				"javascript",
				"webpack-parser-acorn-override-fast-path-gates-parenthesized-expression-lists-15"
			),
			fixture(
				"javascript",
				"webpack-parser-acorn-override-fast-path-gates-parenthesized-expression-lists-16"
			),
			fixture(
				"javascript",
				"webpack-parser-acorn-override-fast-path-gates-parenthesized-expression-lists-17"
			),
			fixture(
				"javascript",
				"webpack-parser-acorn-override-fast-path-gates-parenthesized-expression-lists-18"
			),
			fixture(
				"javascript",
				"webpack-parser-acorn-override-fast-path-gates-parenthesized-expression-lists-19"
			),
			fixture(
				"javascript",
				"webpack-parser-acorn-override-fast-path-gates-parenthesized-expression-lists-20"
			),
			fixture(
				"javascript",
				"webpack-parser-acorn-override-fast-path-gates-parenthesized-expression-lists-21"
			),
			fixture(
				"javascript",
				"webpack-parser-acorn-override-fast-path-gates-parenthesized-expression-lists-22"
			)
		])("preserves the error for %s", (code) => {
			/** @type {SyntaxError | undefined} */
			let expectedError;
			try {
				acorn.parse(code, referenceOptions);
			} catch (error) {
				if (!(error instanceof SyntaxError)) throw error;
				expectedError = error;
			}
			expect(expectedError).toBeInstanceOf(SyntaxError);
			expect(() => estree(code)).toThrow(expectedError);
		});
	});

	it("allows an expression after a closing paren at the root context", () => {
		/**
		 * @param {string} code source
		 * @returns {string[]} every token's type label in order
		 */
		const labels = (code) =>
			[
				...WebpackParser.tokenizer(code, {
					ecmaVersion: "latest",
					sourceType: "script"
				})
			].map((token) => token.type.label);
		// the root context has nothing to pop, so `)` leaves an expression allowed
		// and the `/` after it opens a regexp rather than dividing
		expect(
			labels(
				fixture(
					"javascript",
					"webpack-parser-acorn-override-fast-path-gates-allows-an-expression-after-a"
				)
			)
		).toEqual([")", "regexp"]);
		expect(
			labels(
				fixture(
					"javascript",
					"webpack-parser-acorn-override-fast-path-gates-allows-an-expression-after-a-2"
				)
			)
		).toEqual(["name", "/", "name", "/", "name"]);
	});

	it("executes no base parser prototype code writing a tree", () => {
		// every method and accessor on the base parser's prototype is counted
		// while a feature-rich module parses lazily
		const { Parser } = require("../../../lib/javascript/syntax-parser");

		const source = fixture(
			"javascript",
			"webpack-parser-acorn-override-fast-path-gates-executes-no-base-parser-prototype"
		);
		const { parseProgram } = require("../../../lib/javascript/syntax-parser");

		const parseSource = () =>
			parseProgram(source, 0, { sourceType: "module", comments: [] });
		// warm the construction-shape cache before instrumenting
		parseSource();
		const proto = Parser.prototype;
		/** @typedef {InstanceType<typeof Parser>} BaseParser */
		/** @type {[string, { mock: { calls: { length: number } }, mockRestore: () => void }][]} */
		const spies = [];
		for (const name of Object.getOwnPropertyNames(proto)) {
			if (name === "constructor") continue;
			const descriptor =
				/** @type {PropertyDescriptor} */
				(Object.getOwnPropertyDescriptor(proto, name));
			if (typeof descriptor.value === "function") {
				spies.push([
					name,
					jest.spyOn(
						proto,
						/** @type {jest.FunctionPropertyNames<Required<BaseParser>>} */ (
							name
						)
					)
				]);
			} else if (descriptor.get) {
				spies.push([
					`get ${name}`,
					jest.spyOn(
						proto,
						/** @type {jest.NonFunctionPropertyNames<Required<BaseParser>>} */ (
							name
						),
						"get"
					)
				]);
			}
		}
		/** @type {string[]} */
		let hits;
		try {
			parseSource();
		} finally {
			hits = spies
				.filter(([, spy]) => spy.mock.calls.length > 0)
				.map(([name]) => name);
			for (const [, spy] of spies) spy.mockRestore();
		}
		expect(hits).toEqual([]);
	});

	it("builds fast- and slow-constructed parsers with one field layout", () => {
		// the fast construction path replicates the base constructor, so its key
		// order and option keys must match a super()-built one
		const { defaultOptions } = require("../../../lib/javascript/syntax-parser");

		const fast = new WebpackParser(
			lazyOptions,
			fixture(
				"javascript",
				"webpack-parser-acorn-override-fast-path-gates-builds-fast-and-slow-constructed"
			)
		);
		/** @type {import("../../../lib/javascript/syntax-parser").Options} */
		const slowOptions = {
			...lazyOptions,
			// present-but-undefined checkPrivateFields fails the fast gate
			checkPrivateFields: undefined
		};
		const slow = new WebpackParser(
			slowOptions,
			fixture(
				"javascript",
				"webpack-parser-acorn-override-fast-path-gates-builds-fast-and-slow-constructed"
			)
		);
		expect(Object.keys(fast)).toEqual(Object.keys(slow));
		expect(Object.keys(fast.options)).toEqual(Object.keys(defaultOptions));
	});

	it("adds no field to a parser while it parses", () => {
		// a field first written mid-parse would change the instance's shape
		const source = fixture(
			"javascript",
			"webpack-parser-acorn-override-fast-path-gates-adds-no-field-to-a-parser-while-it"
		);
		for (const options of [lazyOptions, { ecmaVersion: "latest" }]) {
			const parser = new WebpackParser(
				/** @type {import("../../../lib/javascript/syntax-parser").Options} */ (
					options
				),
				source
			);
			const fields = Object.keys(parser);
			parser.parse();
			expect(Object.keys(parser)).toEqual(fields);
			expect(parser.inTemplateElement).toBe(false);
		}
	});

	it("gives a caller who passes no options a copy of the defaults", () => {
		// acorn warns once per module copy that a missing `ecmaVersion` defaults
		// to 2020: a fresh copy leaves the warning for the tests that expect it
		const warn = jest.spyOn(console, "warn").mockImplementation(() => {});
		try {
			jest.isolateModules(() => {
				const {
					defaultOptions,
					getOptions
				} = require("../../../lib/javascript/syntax-parser");

				const options = getOptions(undefined);
				expect(Object.keys(options)).toEqual(Object.keys(defaultOptions));
				expect(options.sourceType).toBe("script");
				expect(options).not.toBe(defaultOptions);
			});
		} finally {
			warn.mockRestore();
		}
	});

	it("fills in the options a caller left out, on a copy of the defaults", () => {
		const {
			defaultOptions,
			getOptions
		} = require("../../../lib/javascript/syntax-parser");

		const defaults = { ...defaultOptions };
		const onToken = () => {};
		// an inherited option is not the caller's own, so its default stands
		const inherited = /** @type {{ sourceType?: "module" }} */ (
			Object.create({ sourceType: "module" })
		);
		const given = Object.assign(inherited, {
			ecmaVersion: /** @type {const} */ (2020),
			onToken,
			strict: undefined,
			unknown: true
		});
		const options = getOptions(given);
		expect(Object.keys(options)).toEqual(Object.keys(defaultOptions));
		expect(options.ecmaVersion).toBe(11);
		expect(options.onToken).toBe(onToken);
		expect(options.strict).toBeUndefined();
		expect(options.sourceType).toBe("script");
		expect(options.allowHashBang).toBe(false);
		expect(defaultOptions).toEqual(defaults);
		// each fast-built parser has a copy of its own to write to
		const first = new WebpackParser(
			lazyOptions,
			fixture(
				"javascript",
				"webpack-parser-acorn-override-fast-path-gates-fills-in-the-options-a-caller-left"
			)
		);
		const second = new WebpackParser(
			lazyOptions,
			fixture(
				"javascript",
				"webpack-parser-acorn-override-fast-path-gates-fills-in-the-options-a-caller-left-2"
			)
		);
		first.options.sourceType = "module";
		expect(second.options.sourceType).toBe("script");
		expect(Object.keys(second.options)).toEqual(Object.keys(defaultOptions));
	});

	it("finds a fast construction's shape by each option it varies with", () => {
		const { getOptions } = require("../../../lib/javascript/syntax-parser");

		/** @type {Partial<import("../../../lib/javascript/syntax-parser").Options>[]} */
		const variants = [
			{},
			{ sourceType: "module" },
			{ strict: true },
			{ allowReturnOutsideFunction: true },
			{ allowImportExportEverywhere: true },
			{ allowAwaitOutsideFunction: true },
			{ allowSuperOutsideMethod: true },
			{ allowHashBang: true },
			{ allowHashBang: false },
			{ ecmaVersion: 2019 },
			// an edition that is neither a number nor a string is keyed by its text
			{ ecmaVersion: Object(2019) },
			{ ecmaVersion: "2019" }
		];
		// twice: the first round builds each shape, the second finds it again
		for (let round = 0; round < 2; round++) {
			for (const variant of variants) {
				const options = {
					...lazyOptions,
					...variant
				};
				const parser = new WebpackParser(
					options,
					fixture(
						"javascript",
						"webpack-parser-acorn-override-fast-path-gates-finds-a-fast-construction-s-shape"
					)
				);
				const expected = getOptions(options);
				for (const name of /** @type {const} */ ([
					"ecmaVersion",
					"sourceType",
					"strict",
					"allowHashBang"
				])) {
					expect(parser.options[name]).toBe(expected[name]);
				}
				// the parser reads these by truthiness, and the shape keeps booleans
				for (const name of /** @type {const} */ ([
					"allowReturnOutsideFunction",
					"allowImportExportEverywhere",
					"allowAwaitOutsideFunction",
					"allowSuperOutsideMethod"
				])) {
					expect(Boolean(parser.options[name])).toBe(Boolean(expected[name]));
				}
				expect(parser.strict).toBe(
					options.sourceType === "module" || options.strict === true
				);
				expect(parser.pos).toBe(parser.options.allowHashBang ? 3 : 0);
			}
		}
	});

	describe("releaseParserCaches", () => {
		const {
			WebpackParser: CacheParser,
			releaseParserCaches
		} = require("../../../lib/javascript/syntax-parser");

		const code = fixture(
			"javascript",
			"webpack-parser-acorn-override-fast-path-gates-release-parser-caches-parses"
		);

		it("parses identically after the caches are released", () => {
			const before = JSON.stringify(estree(code, { sourceType: "module" }));
			releaseParserCaches();
			const after = JSON.stringify(estree(code, { sourceType: "module" }));
			expect(after).toBe(before);
		});

		it("is registered on the compiler's done and failed hooks", () => {
			const Compiler = require("../../../lib/Compiler");
			const JavascriptModulesPlugin = require("../../../lib/javascript/JavascriptModulesPlugin");

			const {
				getNormalizedWebpackOptions
			} = require("../../../lib/config/normalization");
			const compiler = new Compiler(__dirname, getNormalizedWebpackOptions({}));
			new JavascriptModulesPlugin().apply(compiler);
			// the plugin taps the exported function itself, so identity proves
			// the release really runs on both lifecycle ends
			expect(compiler.hooks.done.taps.map((tap) => tap.fn)).toContain(
				releaseParserCaches
			);
			expect(compiler.hooks.failed.taps.map((tap) => tap.fn)).toContain(
				releaseParserCaches
			);
			compiler.hooks.failed.call(new Error("test"));
		});

		it("is idempotent and keeps the tokenizer working", () => {
			releaseParserCaches();
			releaseParserCaches();
			let count = 0;
			for (const token of CacheParser.tokenizer(code, {
				ecmaVersion: "latest",
				sourceType: "module"
			})) {
				if (token) count++;
			}
			expect(count).toBeGreaterThan(10);
		});
	});

	describe("acorn boundary", () => {
		// Either quote style, and the name must end there: a sibling package like
		// `acorn-import-phases` is not the dependency this boundary is about.
		const ACORN_REQUIRE_REGEXP = /\brequire\s*\(\s*["']acorn["'/]/;

		// webpack owns the parser, so importing acorn anywhere in lib is a regression.
		it("keeps acorn out of every lib file", () => {
			const dir = path.resolve(__dirname, "../../../lib");
			/** @type {string[]} */
			const offenders = [];
			/**
			 * @param {string} directory directory to scan
			 */
			const walk = (directory) => {
				for (const entry of fs.readdirSync(directory, {
					withFileTypes: true
				})) {
					const file = path.join(directory, entry.name);
					if (entry.isDirectory()) {
						walk(file);
					} else if (entry.name.endsWith(".js")) {
						const relative = path.relative(dir, file).replace(/\\/g, "/");
						if (ACORN_REQUIRE_REGEXP.test(fs.readFileSync(file, "utf8"))) {
							offenders.push(relative);
						}
					}
				}
			};
			walk(dir);
			expect(offenders).toEqual([]);
		});
	});
});

// webpack's JavaScript parser is a port of acorn, so acorn's own test suite is
// the corpus it owes the same answers on. What each case expects comes from
// acorn itself, parsed side by side below.

const CORPUS_FILE = path.resolve(__dirname, "../../fixtures/acorn-corpus.json");
const ACORN_VERSION = require("acorn/package.json").version;
// acorn ships no tests in its npm tarball, so the corpus is vendored. Refresh
// it by cloning acorn at this version here, then re-running this file with
// WEBPACK_UPDATE_ACORN_CORPUS=1 set.
const ACORN_CHECKOUT = path.resolve(
	__dirname,
	"../../../node_modules/.cache",
	`acorn-${ACORN_VERSION}`
);

const corpus = /** @type {{ acornVersion: string, cases: Corpus[] }} */ (
	JSON.parse(fs.readFileSync(CORPUS_FILE, "utf8"))
);

// Options acorn's own driver reads rather than passes on: they pick which of
// its parsers a case runs under, so only the commonjs filter survives here.
const DRIVER_OPTIONS = new Set(["loose", "commonjs"]);
// Options whose value is a callback, which no vendored corpus can carry.
const CALLBACK_OPTIONS = new Set(["onInsertedSemicolon", "onTrailingComma"]);
// Options acorn's driver hands an array of expectations and reads back after
// the parse. The corpus records that the case asked for them, not what it
// expected, because the run below diffs both parsers' output instead.
const COLLECTOR_OPTIONS = new Set(["onComment", "onToken"]);

/**
 * Load every `tests*.js` of an acorn checkout against a driver that records
 * each case instead of running it. Each file runs as the script it is, against
 * a `require` of this module's own, because a source checkout has no built
 * entry point for the one test file that reads token types off it.
 * @param {string} tests the checkout's `test` directory
 * @returns {RecordedCase[]} every case, in upstream order
 */
const collectAcornCases = (tests) => {
	/** @type {RecordedCase[]} */
	const cases = [];
	let file = "";
	const driver = {
		/**
		 * @param {string} code the source
		 * @param {AstValue} _ast the tree acorn expects, which this file takes from acorn itself instead
		 * @param {Options=} options what the case parses with
		 * @returns {void}
		 */
		test: (code, _ast, options) => {
			cases.push({ file, code, options });
		},
		/**
		 * @param {string} code the source
		 * @param {string} error the message acorn expects, `~`-prefixed when only a substring
		 * @param {Options=} options what the case parses with
		 * @returns {void}
		 */
		testFail: (code, error, options) => {
			cases.push({ file, code, options, error });
		},
		/**
		 * @param {string} code the source
		 * @param {(ast: import("acorn").Program) => string | null} _assert what upstream asserts over the tree, which no corpus can carry
		 * @param {Options=} options what the case parses with
		 * @returns {void}
		 */
		testAssert: (code, _assert, options) => {
			cases.push({ file, code, options });
		}
	};

	/**
	 * @param {string} request what the test file asked for
	 * @returns {typeof driver | typeof acorn} the driver, or the acorn it reads token types from
	 */
	const resolve = (request) => (request.endsWith("driver.js") ? driver : acorn);

	for (const entry of fs.readdirSync(tests).sort()) {
		if (!/^tests.*\.js$/.test(entry)) continue;
		file = entry;
		const source = fs.readFileSync(path.join(tests, entry), "utf8");
		// eslint-disable-next-line no-new-func
		new Function("require", "exports", "module", source)(resolve, {}, {});
	}

	return cases;
};

/**
 * One case as the corpus records it: the source, the options that survive
 * vendoring, and acorn's own verdict.
 * @param {RecordedCase} testCase what the driver recorded
 * @returns {Corpus} the corpus entry
 */
const corpusEntryOf = ({ file, code, options, error }) => {
	/** @type {Options} */
	const kept = {};

	for (const [name, value] of Object.entries(options || { locations: true })) {
		if (CALLBACK_OPTIONS.has(name)) continue;
		if (COLLECTOR_OPTIONS.has(name)) {
			kept[name] = true;
			continue;
		}
		if (!DRIVER_OPTIONS.has(name)) kept[name] = value;
	}
	/** @type {Corpus} */
	const entry = {
		file,
		code,
		options: {
			...kept,
			// acorn's driver parses at ES5 wherever a case named no version.
			ecmaVersion: /** @type {import("acorn").ecmaVersion} */ (
				kept.ecmaVersion || 5
			)
		}
	};

	// `sourceType: "commonjs"` is a second goal symbol acorn runs its script
	// cases under; a case that opts out says so where the run below reads it.
	if (options && options.commonjs === false) entry.commonjs = false;
	if (error !== undefined) entry.error = error;

	return entry;
};

/**
 * The corpus as it is written: one case per line, so a refreshed corpus diffs
 * as the cases that moved.
 * @param {string} version the acorn the cases came from
 * @param {Corpus[]} entries every case
 * @returns {string} the file's contents
 */
const renderCorpus = (version, entries) =>
	[
		"{",
		`"acornVersion": ${JSON.stringify(version)},`,
		'"cases": [',
		entries.map((entry) => JSON.stringify(entry)).join(",\n"),
		"]",
		"}",
		""
	].join("\n");

// Every case is parsed by both parsers, and coverage instrumentation makes the
// parser several times slower, so jest's default 30s is too tight.
const CORPUS_TIMEOUT = 300000;

// What a case is parsed into: a syntax tree, whose ESTree objects are built
// with the options the case asks for. A tree reads at every edition.
/**
 * @param {string} code the source
 * @param {Options} options what the case parses with
 * @returns {import("estree").Program} the program
 */
const parseCase = (code, options) =>
	estree(
		code,
		/** @type {import("../../helpers/javascriptParse").EstreeParseOptions} */ (
			options
		)
	);

// What is asked on top of the options each case carries. Ranges, locations and
// the two collectors are off in most of acorn's cases, and turning them on is
// what reaches webpack's own comment and token bookkeeping. The latest edition
// reaches the productions webpack owns rather than shares with older ones.
/** @type {[string, Options][]} */
const MODES = [
	["as acorn's own suite runs them", {}],
	[
		"with ranges, locations, comments and tokens",
		{ ranges: true, locations: true, onComment: true, onToken: true }
	],
	["as commonjs", { sourceType: "commonjs" }],
	[
		"with ranges, at the latest edition",
		{ ranges: true, ecmaVersion: "latest" }
	]
];

// How deep input may nest before a parser gives up is the runtime's answer,
// not the parser's — JavaScriptCore reaches the depth acorn recorded on
// neither side. The phrase is what a thrown message and that record share.
const STACK_LIMIT = "Not enough stack space";

/**
 * @param {string=} verdict a parse verdict, or acorn's recorded expectation
 * @returns {boolean} whether it is a parser running out of stack
 */
const isStackDepth = (verdict) =>
	verdict !== undefined && verdict.includes(STACK_LIMIT);

/**
 * Whether this host's own `RegExp` built every pattern in a tree, and there was
 * one to build.
 * @param {AstValue} node a node of the tree webpack returned
 * @returns {boolean} whether the engine read them all
 */
const engineBuiltEveryRegExp = (node) => {
	let seen = 0;
	let built = 0;

	/**
	 * @param {AstValue} value anything a node holds
	 * @returns {void}
	 */
	const walk = (value) => {
		if (value === null || typeof value !== "object") return;
		if (Array.isArray(value)) {
			for (const item of value) walk(item);
			return;
		}
		const node = /** @type {AstNode} */ (value);
		if (node.type === "Literal" && node.regex !== undefined) {
			seen++;
			if (node.value instanceof RegExp) built++;
			return;
		}
		for (const key of Object.keys(node)) walk(node[key]);
	};

	walk(node);

	return seen > 0 && seen === built;
};

// WHY: the parser a build runs hands a regexp literal to the host engine and
// re-reads it with the ported validator only where the engine refused it, so a
// pattern this engine builds is taken as written whatever `ecmaVersion` says.
// Which patterns those are is the running V8's answer, not a list — a newer one
// reads more of them, so the tree it built is what the exemption asks.
/**
 * Whether acorn's stricter answer is the one webpack's engine-backed regexp
 * validation is documented to decline to give.
 * @param {AstValue} ours the tree webpack built, or undefined when it threw
 * @param {string=} theirs acorn's verdict
 * @returns {boolean} whether the disagreement is that contract
 */
const isEngineValidated = (ours, theirs) =>
	ours !== undefined &&
	theirs !== undefined &&
	theirs.startsWith("Invalid regular expression:") &&
	engineBuiltEveryRegExp(ours);

/**
 * A token as both parsers describe one: their `TokenType` instances are
 * different objects of different classes, so the label stands in for the type.
 * @param {TokenLike} token the token either parser reported
 * @returns {{ type: string, value: AstValue, start: number, end: number, loc: TokenLike["loc"], range: TokenLike["range"] }} what the comparison reads
 */
const tokenShape = (token) => ({
	type: token.type.label,
	value: token.value,
	start: token.start,
	end: token.end,
	loc: token.loc,
	range: token.range
});

/**
 * The options one case is parsed with, and where its comments and tokens land.
 * @param {Corpus} testCase the case
 * @param {Options} mode what the run asks on top of it
 * @param {import("acorn").Comment[]} comments where comments are collected
 * @param {TokenLike[]} tokens where tokens are collected
 * @returns {CaseOptions} the options both parsers are handed
 */
const optionsFor = (testCase, mode, comments, tokens) => {
	/** @type {CaseOptions} */
	const options = { ...testCase.options, ...mode };
	if (options.onComment) options.onComment = comments;
	if (options.onToken) options.onToken = tokens;
	return options;
};

/**
 * Whether a case is one acorn also runs under `sourceType: "commonjs"`, which
 * is the filter its own runner applies.
 * @param {Corpus} testCase the case
 * @returns {boolean} whether the commonjs goal symbol applies to it
 */
const runsAsCommonjs = (testCase) =>
	testCase.commonjs !== false &&
	!testCase.options.allowAwaitOutsideFunction &&
	(!testCase.options.sourceType || testCase.options.sourceType === "script");

/**
 * Parse one case with both parsers and record how they disagreed.
 * @param {Corpus} testCase the case
 * @param {(code: string, options: Options) => import("estree").Program} parse webpack's entry point
 * @param {boolean} engineValidates whether that entry defers a regexp to the host engine
 * @param {Options} mode what the run asks on top of the case's own options
 * @param {TreeDifference[]} trees where tree, comment and token differences are collected
 * @param {VerdictDifference[]} verdicts where verdicts that disagree are collected
 * @returns {void}
 */
const compareCase = (
	testCase,
	parse,
	engineValidates,
	mode,
	trees,
	verdicts
) => {
	/** @type {import("acorn").Comment[]} */
	const ourComments = [];
	/** @type {TokenLike[]} */
	const ourTokens = [];
	/** @type {import("acorn").Comment[]} */
	const theirComments = [];
	/** @type {TokenLike[]} */
	const theirTokens = [];
	const { code } = testCase;
	const name = JSON.stringify(code);

	/** @type {import("estree").Program | undefined} */
	let ours;
	/** @type {string} */
	let ourVerdict = "parsed";
	try {
		ours = parse(code, optionsFor(testCase, mode, ourComments, ourTokens));
	} catch (err) {
		ourVerdict = /** @type {Error} */ (err).message;
	}

	/** @type {import("acorn").Program | undefined} */
	let theirs;
	/** @type {string} */
	let theirVerdict = "parsed";
	try {
		theirs = acorn.parse(
			code,
			/** @type {import("acorn").Options} */ (
				optionsFor(testCase, mode, theirComments, theirTokens)
			)
		);
	} catch (err) {
		theirVerdict = /** @type {Error} */ (err).message;
	}

	if (ourVerdict !== theirVerdict) {
		if (
			isStackDepth(ourVerdict) ||
			isStackDepth(theirVerdict) ||
			(engineValidates && isEngineValidated(ours, theirVerdict))
		) {
			return;
		}
		verdicts.push({
			case: name,
			file: testCase.file,
			webpack: ourVerdict,
			acorn: theirVerdict
		});
		return;
	}
	if (ourVerdict !== "parsed") return;

	const tree = firstDifference(ours, theirs, "program");
	if (tree) trees.push({ case: name, file: testCase.file, ...tree });
	const comments = firstDifference(ourComments, theirComments, "comments");
	if (comments) trees.push({ case: name, file: testCase.file, ...comments });
	const tokens = firstDifference(
		ourTokens.map((token) => tokenShape(token)),
		theirTokens.map((token) => tokenShape(token)),
		"tokens"
	);
	if (tokens) trees.push({ case: name, file: testCase.file, ...tokens });
};

/**
 * Whether webpack's verdict is the one acorn's own suite recorded for a case.
 * A `~`-prefixed expectation asks for a substring, as acorn's driver does.
 * @param {Corpus} testCase the case
 * @param {string} verdict what webpack answered
 * @returns {boolean} whether the case passes acorn's own assertion
 */
const meetsExpectation = (testCase, verdict) => {
	if (isStackDepth(testCase.error) || isStackDepth(verdict)) return true;
	if (testCase.error === undefined) return verdict === "parsed";
	return testCase.error.startsWith("~")
		? verdict.includes(testCase.error.slice(1))
		: verdict === testCase.error;
};

describe("acorn corpus", () => {
	it("is vendored from the acorn webpack is compared against", () => {
		// The corpus carries acorn's own error messages, so a bumped
		// devDependency needs the refresh below run against the new version.
		expect(corpus.acornVersion).toBe(ACORN_VERSION);
		expect(corpus.cases.length).toBeGreaterThan(3000);
	});

	it("still says what acorn's checked-out suite says", () => {
		// Only where acorn's sources were checked out, which is the one place the
		// vendored corpus can be checked against what it came from.
		const tests = path.join(ACORN_CHECKOUT, "test");
		if (!fs.existsSync(path.join(tests, "driver.js"))) return;
		const refreshed = renderCorpus(
			ACORN_VERSION,
			collectAcornCases(tests).map((testCase) => corpusEntryOf(testCase))
		);
		if (process.env.WEBPACK_UPDATE_ACORN_CORPUS) {
			fs.writeFileSync(CORPUS_FILE, refreshed);
			return;
		}
		expect(refreshed).toBe(fs.readFileSync(CORPUS_FILE, "utf8"));
	});

	describe("the parser a build runs", () => {
		const parse = parseCase;
		const engineValidates = true;

		it.each([
			[
				"inside",
				fixture(
					"javascript",
					"acorn-corpus-keeps-strict-mode-before-the-identifier"
				)
			],
			[
				"instanceofValue",
				fixture(
					"javascript",
					"acorn-corpus-keeps-strict-mode-before-the-identifier-2"
				)
			],
			[
				"in𐐀",
				fixture(
					"javascript",
					"acorn-corpus-keeps-strict-mode-before-the-identifier-3"
				)
			],
			[
				"instanceof𐐀",
				fixture(
					"javascript",
					"acorn-corpus-keeps-strict-mode-before-the-identifier-4"
				)
			]
		])("keeps strict mode before the identifier %s", (_identifier, source) => {
			expect(() =>
				parse(source, {
					ecmaVersion: "latest",
					sourceType: "script"
				})
			).toThrow(/Invalid number/);
		});

		for (const [modeName, mode] of MODES) {
			it(
				`builds acorn's tree ${modeName}`,
				() => {
					/** @type {TreeDifference[]} */
					const trees = [];
					/** @type {VerdictDifference[]} */
					const verdicts = [];
					let compared = 0;
					for (const testCase of corpus.cases) {
						if (mode.sourceType === "commonjs" && !runsAsCommonjs(testCase)) {
							continue;
						}
						compareCase(
							testCase,
							parse,
							engineValidates,
							mode,
							trees,
							verdicts
						);
						compared++;
					}
					expect(reportable(trees)).toEqual([]);
					expect(reportable(verdicts)).toEqual([]);
					expect(compared).toBeGreaterThan(1000);
				},
				CORPUS_TIMEOUT
			);
		}

		it(
			"answers every case the way acorn's own suite asserts",
			() => {
				/** @type {{ case: string, file: string, expected: string, webpack: string }[]} */
				const differences = [];
				for (const testCase of corpus.cases) {
					/** @type {import("estree").Program | undefined} */
					let ours;
					/** @type {string} */
					let verdict = "parsed";
					try {
						ours = parse(testCase.code, optionsFor(testCase, {}, [], []));
					} catch (err) {
						verdict = /** @type {Error} */ (err).message;
					}
					if (meetsExpectation(testCase, verdict)) continue;
					if (engineValidates && isEngineValidated(ours, testCase.error)) {
						continue;
					}
					differences.push({
						case: JSON.stringify(testCase.code),
						file: testCase.file,
						expected: testCase.error || "parsed",
						webpack: verdict
					});
				}
				expect(reportable(differences)).toEqual([]);
			},
			CORPUS_TIMEOUT
		);
	});
});

describe("acorn corpus recording", () => {
	/**
	 * A checkout holding one test file, written the way acorn writes them.
	 * @param {string} source what the file calls the driver with
	 * @returns {string} the directory to collect from
	 */
	const checkoutWith = (source) => {
		const dir = fs.mkdtempSync(path.join(os.tmpdir(), "acorn-corpus-"));
		fs.writeFileSync(path.join(dir, "tests-fake.js"), source);
		// only `tests*.js` is read, so a sibling the collector must skip
		fs.writeFileSync(path.join(dir, "driver.js"), "throw new Error('read')");
		return dir;
	};

	it("records what acorn's driver would have run", () => {
		const dir = checkoutWith(
			[
				'var driver = require("./driver.js");',
				'var acorn = require("../../acorn");',
				'driver.test("var x", { type: "Program" }, { ecmaVersion: 2015 });',
				'driver.testFail("var", "Unexpected token (1:3)");',
				'driver.testAssert("x", function (ast) { return ast ? null : "no"; });',
				'if (!acorn.tokTypes) throw new Error("no token types");'
			].join("\n")
		);

		expect(collectAcornCases(dir)).toEqual([
			{
				file: "tests-fake.js",
				code: "var x",
				options: { ecmaVersion: 2015 }
			},
			{
				file: "tests-fake.js",
				code: "var",
				options: undefined,
				error: "Unexpected token (1:3)"
			},
			{ file: "tests-fake.js", code: "x", options: undefined }
		]);
		fs.rmSync(dir, { recursive: true });
	});

	it("keeps only the options a vendored case can carry", () => {
		expect(
			corpusEntryOf({
				file: "tests-fake.js",
				code: "x",
				options: {
					ecmaVersion: 2020,
					sourceType: "module",
					onComment: [],
					onToken: [],
					onTrailingComma() {},
					loose: false,
					commonjs: false
				},
				error: "~boom"
			})
		).toEqual({
			file: "tests-fake.js",
			code: "x",
			options: {
				ecmaVersion: 2020,
				sourceType: "module",
				onComment: true,
				onToken: true
			},
			commonjs: false,
			error: "~boom"
		});
	});

	it("parses a case naming no version as acorn's driver does", () => {
		expect(corpusEntryOf({ file: "f.js", code: "x" }).options).toEqual({
			locations: true,
			ecmaVersion: 5
		});
	});

	it("writes one case per line under the version they came from", () => {
		/**
		 * @param {string} code the case's source
		 * @returns {Corpus} the entry
		 */
		const entry = (code) => ({
			file: "f.js",
			code,
			options: { ecmaVersion: 5 }
		});

		expect(renderCorpus("8.0.0", [entry("a"), entry("b")])).toBe(
			[
				"{",
				'"acornVersion": "8.0.0",',
				'"cases": [',
				'{"file":"f.js","code":"a","options":{"ecmaVersion":5}},',
				'{"file":"f.js","code":"b","options":{"ecmaVersion":5}}',
				"]",
				"}",
				""
			].join("\n")
		);
	});
});

// The owned validator runs on a parse only for a pattern the host engine
// rejected; the base tokenizer validates every literal, as acorn does.
/** @type {import("acorn").ecmaVersion[]} */
const ECMA_VERSIONS = [5, 2015, 2017, 2018, 2020, 2022, 2024, 2025, "latest"];

// Each a regexp literal, as `/pattern/flags;`.
const PATTERNS = fixtures("javascript")
	.filter(({ name }) => /^reg-exp-validator-pattern(-\d+)?$/.test(name))
	.map(({ source }) => source);

// Acorn 8.19.2 treats groups in sequential disjunctions as alternatives.
// Both captures can participate, so the validator and host must reject them.
const ACORN_SEQUENTIAL_GROUPS = [
	"reg-exp-validator-pattern-35",
	"reg-exp-validator-pattern-40"
].map((name) => fixture("javascript", name));

/**
 * What a parser makes of a regexp literal: `parsed`, or the error it threw.
 * @template T
 * @param {(source: string, options: { ecmaVersion: import("acorn").ecmaVersion }) => T} parse the parser
 * @param {string} source the program text
 * @param {import("acorn").ecmaVersion} ecmaVersion the ecmaVersion to parse at
 * @returns {string} the verdict
 */
const verdictOf = (parse, source, ecmaVersion) => {
	try {
		parse(source, { ecmaVersion });
		return "parsed";
	} catch (err) {
		return /** @type {Error} */ (err).message;
	}
};

/**
 * Reads every token of a source with the base tokenizer, which validates each
 * regexp literal it reads.
 * @param {string} code the source
 * @param {PortOptions} options what to read it as
 * @returns {import("../../../lib/javascript/syntax-parser").Token[]} its tokens
 */
const tokenizeAll = (code, options) => [...Parser.tokenizer(code, options)];

describe("RegExpValidator", () => {
	for (const ecmaVersion of ECMA_VERSIONS) {
		it(`rejects and accepts the same patterns as acorn at ecmaVersion ${ecmaVersion}`, () => {
			/** @type {{ source: string, ours: string, theirs: string }[]} */
			const differences = [];
			let rejected = 0;
			for (const source of PATTERNS) {
				const ours = verdictOf(tokenizeAll, source, ecmaVersion);
				const theirs = verdictOf(
					(code, options) => acorn.parse(code, options),
					source,
					ecmaVersion
				);
				if (ours !== theirs) differences.push({ source, ours, theirs });
				if (theirs !== "parsed") rejected++;
			}
			expect(differences).toEqual(
				ecmaVersion === "latest" || ecmaVersion >= 2025
					? ACORN_SEQUENTIAL_GROUPS.map((source) => ({
							source,
							ours: `Invalid regular expression: ${source.slice(0, source.lastIndexOf("/") + 1)}: Duplicate capture group name (1:1)`,
							theirs: "parsed"
						}))
					: []
			);
			// the corpus is meant to exercise the error paths, not only the happy ones
			expect(rejected).toBeGreaterThan(PATTERNS.length / 4);
		});
	}

	it.each(ACORN_SEQUENTIAL_GROUPS)(
		"rejects duplicate names in sequential groups: %s",
		(source) => {
			expect(
				() =>
					new (require("vm").Script)(
						fixture("javascript", "reg-exp-validator-pattern-39")
					)
			).not.toThrow();
			expect(() => new (require("vm").Script)(source)).toThrow();
			expect(() => tokenizeAll(source, { ecmaVersion: "latest" })).toThrow(
				/Duplicate capture group name/
			);
			expect(() =>
				acorn.parse(source, { ecmaVersion: "latest" })
			).not.toThrow();
		}
	);

	it("reports the flag errors before reading the pattern", () => {
		// the pattern is malformed too, so the flag error has to win the race
		expect(() =>
			tokenizeAll(
				fixture(
					"javascript",
					"reg-exp-validator-reports-the-flag-errors-before-reading-the-pattern"
				),
				{ ecmaVersion: 2024 }
			)
		).toThrow(/Duplicate regular expression flag/);
		expect(() =>
			tokenizeAll(
				fixture(
					"javascript",
					"reg-exp-validator-reports-the-flag-errors-before-reading-the-pattern-2"
				),
				{ ecmaVersion: 2024 }
			)
		).toThrow(/Invalid regular expression flag/);
		expect(() =>
			tokenizeAll(
				fixture(
					"javascript",
					"reg-exp-validator-reports-the-flag-errors-before-reading-the-pattern-3"
				),
				{ ecmaVersion: 2024 }
			)
		).toThrow(/Invalid regular expression flag/);
		expect(() =>
			tokenizeAll(
				fixture(
					"javascript",
					"reg-exp-validator-reports-the-flag-errors-before-reading-the-pattern-4"
				),
				{ ecmaVersion: 2023 }
			)
		).toThrow(/Invalid regular expression flag/);
		expect(() =>
			tokenizeAll(
				fixture(
					"javascript",
					"reg-exp-validator-reports-the-flag-errors-before-reading-the-pattern-4"
				),
				{ ecmaVersion: 2024 }
			)
		).toThrow(/Unterminated group/);
	});

	it("reads a name repeated across alternatives at the cost of distinct ones", () => {
		// Both patterns are legal and the same size; only the duplicate one asks
		// which alternatives rule each other out, which acorn answers by walking
		// one branch chain per node of the other (acornjs/acorn#1445).
		/**
		 * @param {string} source the program to parse
		 * @returns {number} the fastest of three parses, in nanoseconds
		 */
		const best = (source) => {
			let fastest = Infinity;
			for (let run = 0; run < 3; run++) {
				const started = process.hrtime.bigint();
				tokenizeAll(source, { ecmaVersion: "latest" });
				fastest = Math.min(fastest, Number(process.hrtime.bigint() - started));
			}
			return fastest;
		};
		const distinct = best(
			fixture(
				"javascript",
				"reg-exp-validator-reads-a-name-repeated-across-alternatives-at-the-cost-of-distinct"
			)
		);
		const repeated = best(
			fixture(
				"javascript",
				"reg-exp-validator-reads-a-name-repeated-across-alternatives-at-the-cost-of-distinct-2"
			)
		);
		// The two were ~80x apart before the rewrite and are within noise of each
		// other after it, so the bound only has to catch the quadratic walk.
		expect(repeated).toBeLessThan(distinct * 10);
	});
});

/**
 * acorn's exports, with those its typings omit as the port's contract types them.
 * @typedef {typeof acorn & Pick<ParserExports, "isIdentifierChar" | "isIdentifierStart" | "isNewLine" | "keywordTypes" | "tokContexts">} AcornExports
 */
const acornPort = /** @type {AcornExports} */ (acorn);
const {
	Position,
	ParserSourceLocation,
	defaultOptions,
	getLineInfo,
	isIdentifierChar,
	isIdentifierStart,
	isNewLine,
	keywordTypes,
	tokContexts,
	tokTypes
} = require("../../../lib/javascript/syntax-parser");

// Programs a build parses, each into a syntax tree whose ESTree objects are
// built with what every option set asks for, held to acorn's.

/** @type {string[]} */
const PROGRAMS = [
	// statements
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-2"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-3"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-4"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-5"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-6"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-7"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-8"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-9"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-10"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-11"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-12"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-13"
	),
	fixture(
		"javascript",
		"acorn-corpus-the-parser-a-build-runs-builds-acorn-s-tree-as-acorn-s-own-suite-2"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-14"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-15"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-16"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-17"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-18"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-19"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-20"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-21"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-22"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-23"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-24"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-25"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-26"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-27"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-28"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-29"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-30"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-31"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-32"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-33"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-34"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-35"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-36"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-37"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-38"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-39"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-40"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-41"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-42"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-43"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-44"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-45"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-46"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-47"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-48"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-49"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-50"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-51"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-52"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-53"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-54"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-55"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-56"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-57"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-58"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-59"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-60"
	),
	fixture(
		"javascript",
		"acorn-corpus-the-parser-a-build-runs-builds-acorn-s-tree-as-acorn-s-own-suite-3"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-61"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-62"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-63"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-64"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-65"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-66"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-67"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-68"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-69"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-70"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-71"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-72"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-73"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-74"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-75"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-76"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-77"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-78"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-79"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-80"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-81"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-82"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-83"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-84"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-85"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-86"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-87"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-88"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-89"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-90"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-91"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-92"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-93"
	),
	fixture(
		"javascript",
		"webpack-parser-reserved-words-and-bindings-should-reject-contextual-and-reserved"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-94"
	),
	fixture(
		"javascript",
		"webpack-parser-reserved-words-and-bindings-should-reject-contextual-and-reserved-2"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-95"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-96"
	),
	fixture(
		"javascript",
		"webpack-parser-expressions-spreads-and-parameter-checks-should-check-identifier-3"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-97"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-98"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-99"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-100"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-101"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-102"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-103"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-104"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-105"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-106"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-107"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-108"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-109"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-110"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-111"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-112"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-113"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-114"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-115"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-116"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-117"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-118"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-119"
	),
	fixture(
		"javascript",
		"acorn-corpus-the-parser-a-build-runs-builds-acorn-s-tree-as-acorn-s-own-suite-4"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-120"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-121"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-122"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-123"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-124"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-125"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-126"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-127"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-128"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-129"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-130"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-131"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-132"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-133"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-134"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-135"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-136"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-137"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-138"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-139"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-140"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-141"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-142"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-143"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-144"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-145"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-146"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-147"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-148"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-149"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-150"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-151"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-152"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-153"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-154"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-155"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-156"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-157"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-158"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-159"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-160"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-161"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-162"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-163"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-164"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-165"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-166"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-167"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-168"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-169"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-170"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-171"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-172"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-173"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-174"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-175"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-176"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-177"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-178"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-179"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-180"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-181"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-182"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-183"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-184"
	),
	fixture(
		"javascript",
		"acorn-corpus-the-parser-a-build-runs-builds-acorn-s-tree-as-acorn-s-own-suite-5"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-185"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-186"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-187"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-188"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-189"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-190"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-191"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-192"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-193"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-194"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-195"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-196"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-197"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-198"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-199"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-200"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-201"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-202"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-203"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-204"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-205"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-206"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-207"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-208"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-209"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-210"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-211"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-212"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-213"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-214"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-215"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-216"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-217"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-218"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-219"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-220"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-221"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-222"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-223"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-224"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-225"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-226"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-227"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-228"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-229"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-230"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-231"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-232"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-233"
	),
	fixture(
		"javascript",
		"acorn-corpus-the-parser-a-build-runs-builds-acorn-s-tree-as-acorn-s-own-suite-6"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-234"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-235"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-236"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-237"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-238"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-239"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-240"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-241"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-242"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-243"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-244"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-245"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-246"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-247"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-248"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-249"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-250"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-251"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-252"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-253"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-254"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-255"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-256"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-257"
	),
	fixture(
		"javascript",
		"acorn-corpus-the-parser-a-build-runs-builds-acorn-s-tree-as-acorn-s-own-suite-7"
	),
	fixture(
		"javascript",
		"acorn-corpus-the-parser-a-build-runs-builds-acorn-s-tree-as-acorn-s-own-suite-8"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-258"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-259"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-260"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-261"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-262"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-263"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-264"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-265"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-266"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-267"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-268"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-269"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-270"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-271"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-272"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-273"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-274"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-275"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-276"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-277"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-278"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-279"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-280"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-281"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-282"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-283"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-284"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-285"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-286"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-287"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-288"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-289"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-290"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-291"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-292"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-293"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-294"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-295"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-296"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-297"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-298"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-299"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-300"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-301"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-302"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-303"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-304"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-305"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-306"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-307"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-308"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-309"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-310"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-311"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-312"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-313"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-314"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-315"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-316"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-317"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-318"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-319"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-320"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-321"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-322"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-323"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-324"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-325"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-326"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-327"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-328"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-329"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-330"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-331"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-332"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-333"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-334"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-61"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-335"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-336"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-337"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-338"
	),
	fixture(
		"javascript",
		"acorn-corpus-the-parser-a-build-runs-builds-acorn-s-tree-as-acorn-s-own-suite-3"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-339"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-340"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-341"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-342"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-343"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-344"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-345"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-346"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-347"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-348"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-349"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-350"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-351"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-352"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-353"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-354"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-355"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-356"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-357"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-358"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-359"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-360"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-361"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-362"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-363"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-364"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-365"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-366"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-367"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-368"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-369"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-370"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-371"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-372"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-373"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-374"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-375"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-376"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-377"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-378"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-379"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-380"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-381"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-382"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-383"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-384"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-385"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-386"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-387"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-388"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-389"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-390"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-391"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-392"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-393"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-394"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-764"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-395"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-396"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-397"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-398"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-399"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-400"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-401"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-402"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-403"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-404"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-405"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-406"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-407"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-408"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-409"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-410"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-411"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-412"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-413"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-414"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-415"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-416"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-417"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-418"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-419"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-420"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-421"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-422"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-423"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-424"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-425"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-426"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-427"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-428"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-429"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-430"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-431"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-432"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-433"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-434"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-435"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-436"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-437"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-438"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-439"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-440"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-440"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-441"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-442"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-442"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-443"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-443"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-444"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-760"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-761"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-762"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-763"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-445"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-446"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-446"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-447"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-448"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-449"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-450"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-451"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-452"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-453"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-454"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-455"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-456"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-457"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-458"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-459"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-460"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-461"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-462"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-463"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-464"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-465"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-466"
	),
	// explicit resource management
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-467"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-468"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-469"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-470"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-471"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-472"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-473"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-474"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-475"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-476"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-477"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-478"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-479"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-480"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-481"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-482"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-483"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-484"
	),
	fixture(
		"javascript",
		"acorn-corpus-the-parser-a-build-runs-builds-acorn-s-tree-as-acorn-s-own-suite-9"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-485"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-486"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-487"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-488"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-489"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-490"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-491"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-492"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-493"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-494"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-495"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-496"
	),
	// destructuring and assignment targets
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-497"
	),
	fixture(
		"javascript",
		"webpack-parser-object-literals-and-patterns-single-shape-nodes-should-keep-acorn-4"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-498"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-499"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-500"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-501"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-502"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-503"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-504"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-505"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-506"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-507"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-508"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-509"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-510"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-511"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-512"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-513"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-514"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-515"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-516"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-517"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-518"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-519"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-520"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-521"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-522"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-523"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-524"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-525"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-526"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-527"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-528"
	),
	fixture(
		"javascript",
		"webpack-parser-subscript-parsing-should-parse-async-arrows-through-the-call-2"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-529"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-530"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-531"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-532"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-533"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-534"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-535"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-536"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-537"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-538"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-539"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-540"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-541"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-542"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-543"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-544"
	),
	// statements
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-545"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-546"
	),
	fixture(
		"javascript",
		"acorn-corpus-the-parser-a-build-runs-builds-acorn-s-tree-as-acorn-s-own-suite-10"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-547"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-548"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-549"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-550"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-551"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-552"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-553"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-554"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-555"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-556"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-557"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-558"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-559"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-560"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-561"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-562"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-563"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-564"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-565"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-566"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-567"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-568"
	),
	// classes
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-569"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-570"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-571"
	),
	fixture(
		"javascript",
		"acorn-corpus-the-parser-a-build-runs-builds-acorn-s-tree-as-acorn-s-own-suite-11"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-572"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-573"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-574"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-575"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-576"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-577"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-578"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-579"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-580"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-581"
	),
	// modules
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-582"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-583"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-584"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-585"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-586"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-587"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-588"
	),
	fixture(
		"javascript",
		"acorn-corpus-the-parser-a-build-runs-builds-acorn-s-tree-as-acorn-s-own-suite-12"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-589"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-590"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-591"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-592"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-593"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-594"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-595"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-596"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-597"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-598"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-599"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-600"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-601"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-602"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-603"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-604"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-605"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-606"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-607"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-608"
	),
	// tokens
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-609"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-610"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-611"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-612"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-613"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-614"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-615"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-616"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-617"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-618"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-619"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-620"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-621"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-622"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-623"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-624"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-625"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-626"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-627"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-628"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-629"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-630"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-631"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-632"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-633"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-634"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-635"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-636"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-637"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-638"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-639"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-640"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-641"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-642"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-643"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-644"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-645"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-646"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-647"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-648"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-649"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-650"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-651"
	),
	// second pass over the grammar's remaining branches
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-652"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-653"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-654"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-655"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-656"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-657"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-658"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-659"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-660"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-661"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-662"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-663"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-664"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-665"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-666"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-667"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-668"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-669"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-670"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-671"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-672"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-673"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-674"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-675"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-676"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-677"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-678"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-679"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-680"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-681"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-682"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-683"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-684"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-685"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-686"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-687"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-688"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-689"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-690"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-691"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-692"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-693"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-694"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-695"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-696"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-697"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-698"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-699"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-700"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-701"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-702"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-703"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-704"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-705"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-706"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-707"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-708"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-709"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-710"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-711"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-712"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-713"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-714"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-715"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-716"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-717"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-718"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-719"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-720"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-721"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-722"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-723"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-724"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-725"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-726"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-727"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-728"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-729"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-730"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-731"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-732"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-733"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-734"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-688"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-735"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-736"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-737"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-738"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-739"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-740"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-741"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-742"
	),
	// what the look-ahead past `let`, `async` and `using` skips
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-743"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-744"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-745"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-746"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-747"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-748"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-749"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-750"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-751"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-752"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-753"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-754"
	),
	// more lexical declarations in one block than a bit mask holds
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-755"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-756"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-757"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-758"
	),
	fixture(
		"javascript",
		"parser-parses-like-acorn-for-every-program-as-script-latest-759"
	)
];

/** @typedef {Omit<EstreeParseOptions & import("acorn").Options, "onComment" | "onToken">} OptionSet options both parsers read alike */
/** @typedef {{ ast: ReturnType<typeof plain>, comments: ReturnType<typeof plain>, tokens: ReturnType<typeof plain> } | { error: string, pos: number | undefined, loc: ReturnType<typeof plain>, raisedAt: number | undefined }} Outcome what a parser makes of a program, as plain data */

/** @type {[string, OptionSet][]} */
const OPTION_SETS = [
	["script, latest", { ecmaVersion: "latest", sourceType: "script" }],
	["module, latest", { ecmaVersion: "latest", sourceType: "module" }],
	["commonjs, latest", { ecmaVersion: "latest", sourceType: "commonjs" }],
	["script, es3", { ecmaVersion: 3 }],
	["script, es5", { ecmaVersion: 5 }],
	["script, es2015", { ecmaVersion: 2015 }],
	["script, es2017", { ecmaVersion: 2017 }],
	["script, es2018", { ecmaVersion: 9 }],
	["module, es2020", { ecmaVersion: 2020, sourceType: "module" }],
	["module, es2022", { ecmaVersion: 2022, sourceType: "module" }],
	[
		"script with locations",
		{ ecmaVersion: "latest", sourceType: "script", locations: true }
	],
	[
		"module with locations and ranges",
		{
			ecmaVersion: "latest",
			sourceType: "module",
			locations: true,
			ranges: true
		}
	],
	[
		"script with a source file",
		{ ecmaVersion: "latest", locations: true, sourceFile: "a.js" }
	],
	[
		"script with everything allowed",
		{
			ecmaVersion: "latest",
			allowReturnOutsideFunction: true,
			allowImportExportEverywhere: true,
			allowAwaitOutsideFunction: true,
			allowSuperOutsideMethod: true,
			allowHashBang: true,
			allowReserved: true
		}
	],
	[
		"script with reserved words refused",
		{ ecmaVersion: "latest", allowReserved: "never" }
	],
	[
		"script with parens preserved",
		{ ecmaVersion: "latest", preserveParens: true }
	],
	[
		"module with private fields unchecked",
		{ ecmaVersion: "latest", sourceType: "module", checkPrivateFields: false }
	],
	["script without hashbang", { ecmaVersion: "latest", allowHashBang: false }],
	["strict script", { ecmaVersion: "latest", strict: true }],
	[
		"script allowing await and super anywhere",
		{
			ecmaVersion: "latest",
			allowAwaitOutsideFunction: true,
			allowSuperOutsideMethod: true,
			allowImportExportEverywhere: true
		}
	],
	["script, es2021 with hashbang", { ecmaVersion: 2021, allowHashBang: true }]
];

/**
 * What a parser makes of a program: its tree, comments and tokens, or the
 * error it threw with where it was raised.
 * @template C, K, T
 * @param {(source: string, options: OptionSet & { onComment: C[], onToken: K[] }) => T} parse the parser, collecting comments of type `C` and tokens of type `K`
 * @param {string} source the program text
 * @param {OptionSet} options parse options
 * @returns {Outcome} the outcome as plain data
 */
const outcomeOf = (parse, source, options) => {
	/** @type {C[]} */
	const comments = [];
	/** @type {K[]} */
	const tokens = [];
	try {
		const ast = parse(source, {
			...options,
			onComment: comments,
			onToken: tokens
		});
		return {
			ast: plain(ast),
			comments: plain(comments),
			tokens: plain(tokens)
		};
	} catch (err) {
		const error =
			/** @type {Error & { pos?: number, loc?: { line: number, column: number }, raisedAt?: number }} */ (
				err
			);
		return {
			error: error.message,
			pos: error.pos,
			loc: plain(error.loc),
			raisedAt: error.raisedAt
		};
	}
};

describe("Parser", () => {
	it.each([
		{
			name: "const-destructuring-missing-initializer",
			error: /Complex binding patterns require an initialization value \(1:9\)/
		},
		{
			name: "parenthesized-pattern-before-assignment-default",
			error: /Assigning to rvalue \(1:1\)/
		}
	])("rejects $name", ({ name, error }) => {
		const source = fixture("javascript", name);
		expect(() => estree(source, { ecmaVersion: "latest" })).toThrow(error);
		expect(() => acorn.parse(source, { ecmaVersion: "latest" })).toThrow(error);
		expect(() => new (require("vm").Script)(source)).toThrow();
	});

	describe("parses like acorn", () => {
		for (const [name, options] of OPTION_SETS) {
			it(`for every program as ${name}`, () => {
				/** @type {{ source: string, ours: Outcome, theirs: Outcome }[]} */
				const differences = [];
				let rejected = 0;
				for (const source of PROGRAMS) {
					// webpack reads the legacy `assert` clause acorn has dropped
					if (/ assert \{/.test(source)) continue;
					const ours = outcomeOf(
						(
							code,
							/** @type {OptionSet & { onComment: AcornComment[], onToken: import("../../../lib/javascript/syntax-parser").Token[] }} */ opts
						) => estree(code, opts),
						source,
						options
					);
					const theirs = outcomeOf(
						(
							code,
							/** @type {OptionSet & { onComment: acorn.Comment[], onToken: acorn.Token[] }} */ opts
						) => acorn.Parser.parse(code, opts),
						source,
						options
					);
					if (JSON.stringify(ours) !== JSON.stringify(theirs)) {
						differences.push({ source, ours, theirs });
					}
					if ("error" in theirs) rejected++;
				}
				expect(differences).toEqual([]);
				expect(rejected).toBeGreaterThan(0);
				expect(rejected).toBeLessThan(PROGRAMS.length);
			});
		}
	});

	describe("division after an operand", () => {
		/**
		 * @param {AstValue} node a parsed node or a value inside one
		 * @param {{ divisions: number, regexps: number }} counts what was seen so far
		 * @returns {{ divisions: number, regexps: number }} the counts
		 */
		const countSlashes = (node, counts = { divisions: 0, regexps: 0 }) => {
			if (Array.isArray(node)) {
				for (const item of node) countSlashes(item, counts);
			} else if (node && typeof node === "object") {
				const object = /** @type {AstNode} */ (node);
				if (object.type === "BinaryExpression" && object.operator === "/") {
					counts.divisions++;
				}
				if (object.type === "Literal" && object.regex) counts.regexps++;
				for (const key of Object.keys(object)) {
					if (key !== "type") countSlashes(object[key], counts);
				}
			}
			return counts;
		};

		for (const [
			name,
			divisions,
			regexps
		] of /** @type {[string, number, number][]} */ ([
			["a-function-or-class-expression", 12, 0],
			["a-keyword-or-of-after-optional-chaining", 6, 0],
			["an-identifier-named-of", 4, 2],
			["a-class-or-function-property-after-optional-chaining", 9, 0],
			["a-class-with-a-conditional-in-extends", 6, 1]
		])) {
			it(`reads the slashes after ${name.replace(/-/g, " ")}`, () => {
				const source = fixture(
					"javascript",
					`parser-division-after-an-operand-${name}`
				);
				// the host engine reads `?.` only from Node.js 14 on
				if (!source.includes("?.") || supportsOptionalChaining()) {
					expect(() => new (require("vm").Script)(source)).not.toThrow();
				}
				// the parse a build runs
				JavascriptParser._parseTree(source, "auto", false).tree.release();
				expect(
					countSlashes(
						plain(
							estree(source, { ecmaVersion: "latest", sourceType: "script" })
						)
					)
				).toEqual({ divisions, regexps });
			});
		}
	});

	it("reads a regexp after await that the tokenizer took for `/=`, unlike acorn", () => {
		// acorn 8 refuses it; V8 and the spec read `await /=/g` as a regexp
		const source = fixture(
			"javascript",
			"parser-reads-a-regexp-after-await-that-the-tokenizer-took-for-unlike-acorn"
		);
		expect(() => new (require("vm").Script)(source)).not.toThrow();
		expect(() => acorn.Parser.parse(source, { ecmaVersion: "latest" })).toThrow(
			/Unexpected token/
		);
		const ast = estree(source);
		const statement = /** @type {import("estree").ExpressionStatement} */ (
			/** @type {import("estree").FunctionDeclaration} */ (ast.body[0]).body
				.body[0]
		);
		expect(
			/** @type {import("estree").RegExpLiteral} */ (
				/** @type {import("estree").AwaitExpression} */ (statement.expression)
					.argument
			).regex
		).toEqual({
			pattern: "=",
			flags: "g"
		});
	});

	describe("static entry points", () => {
		it("tokenizes like acorn", () => {
			const source = fixture(
				"javascript",
				"parser-static-entry-points-tokenizes-like-acorn"
			);
			/** @type {PortOptions & import("acorn").Options} */
			const options = { ecmaVersion: "latest", locations: true, ranges: true };
			expect(plain([...Parser.tokenizer(source, options)])).toEqual(
				plain([...acornPort.Parser.tokenizer(source, options)])
			);
			const tokenizer = Parser.tokenizer(
				fixture(
					"javascript",
					"parser-static-entry-points-tokenizes-like-acorn-2"
				),
				{ ecmaVersion: 2020 }
			);
			expect(tokenizer.getToken().value).toBe("a");
			expect(tokenizer.getToken().value).toBe("b");
			expect(tokenizer.getToken().type).toBe(tokTypes.eof);
		});

		it("normalizes options like acorn", () => {
			const warn = jest.spyOn(console, "warn").mockImplementation(() => {});
			try {
				expect(
					tokenizeAll(
						fixture(
							"javascript",
							"webpack-parser-automatic-semicolon-insertion-should-keep-splitting-statements-at-3"
						),
						{}
					)
				).not.toHaveLength(0);
				expect(
					tokenizeAll(
						fixture(
							"javascript",
							"parser-static-entry-points-normalizes-options-like-acorn"
						),
						{}
					)
				).not.toHaveLength(0);
				expect(warn).toHaveBeenCalledTimes(1);
				expect(/** @type {string} */ (warn.mock.calls[0][0])).toMatch(
					/ecmaVersion is required/
				);
			} finally {
				warn.mockRestore();
			}
			expect(() =>
				tokenizeAll(
					fixture(
						"javascript",
						"webpack-parser-automatic-semicolon-insertion-should-keep-splitting-statements-at-3"
					),
					{
						ecmaVersion: "latest",
						sourceType: "commonjs",
						allowAwaitOutsideFunction: true
					}
				)
			).toThrow(/allowAwaitOutsideFunction with sourceType: commonjs/);
			expect(() =>
				acorn.Parser.parse(
					fixture(
						"javascript",
						"webpack-parser-automatic-semicolon-insertion-should-keep-splitting-statements-at-3"
					),
					{
						ecmaVersion: "latest",
						sourceType: "commonjs",
						allowAwaitOutsideFunction: true
					}
				)
			).toThrow(/allowAwaitOutsideFunction with sourceType: commonjs/);
			// The defaults are acorn's but the three only a node reads, plus the hook
			// webpack adds: a reader takes what it needs off the parser itself.
			expect(Object.keys(defaultOptions).sort()).toEqual(
				[
					...Object.keys(acornPort.defaultOptions).filter(
						(name) =>
							name !== "program" &&
							name !== "directSourceFile" &&
							name !== "startLocation"
					),
					"onTokenRead"
				].sort()
			);
		});

		it("reports inserted semicolons and trailing commas like acorn", () => {
			const source = fixture(
				"javascript",
				"parser-static-entry-points-reports-inserted-semicolons-and-trailing-commas-like"
			);
			/** @typedef {{ line: number, column: number }} Place */
			/** @typedef {{ ecmaVersion: "latest", locations: boolean, allowReturnOutsideFunction: boolean, onInsertedSemicolon: (end: number, loc?: Place | null) => void, onTrailingComma: (end: number, loc?: Place | null) => void }} PunctuationOptions */
			/**
			 * @template T
			 * @param {(code: string, options: PunctuationOptions) => T} parse the parser
			 * @param {boolean=} locations whether the events carry where they are
			 * @returns {[string, number, ReturnType<typeof plain> | null | undefined][]} each semicolon and comma reported
			 */
			const eventsOf = (parse, locations = true) => {
				/** @type {[string, number, ReturnType<typeof plain> | null | undefined][]} */
				const events = [];
				parse(source, {
					ecmaVersion: "latest",
					locations,
					allowReturnOutsideFunction: true,
					onInsertedSemicolon: (end, loc) => {
						events.push(["semicolon", end, loc && plain(loc)]);
					},
					onTrailingComma: (end, loc) => {
						events.push(["comma", end, loc && plain(loc)]);
					}
				});
				return events;
			};
			const theirs = eventsOf((code, opts) => acorn.Parser.parse(code, opts));
			expect(theirs).not.toHaveLength(0);
			expect(eventsOf((code, opts) => estree(code, opts))).toEqual(theirs);
			const unlocated = eventsOf(
				(code, opts) => acorn.Parser.parse(code, opts),
				false
			);
			expect(eventsOf((code, opts) => estree(code, opts), false)).toEqual(
				unlocated
			);
		});
	});

	describe("helpers", () => {
		it("maps offsets to lines like acorn", () => {
			const input = "a\nbb\r\nccc\u2028d";
			for (const offset of [0, 1, 2, 4, 5, 6, 7, 10, 11, 12]) {
				expect(plain(getLineInfo(input, offset))).toEqual(
					plain(acornPort.getLineInfo(input, offset))
				);
			}
			expect(new Position(3, 4).offset(2)).toEqual(new Position(3, 6));
			expect(
				new ParserSourceLocation(
					{ sourceFile: "f.js" },
					new Position(1, 0),
					new Position(1, 1)
				).source
			).toBe("f.js");
		});

		it("classifies identifier characters like acorn", () => {
			for (const code of [
				0x24, 0x30, 0x41, 0x5f, 0x61, 0xaa, 0x2118, 0x309b, 0x10000, 0xe0001,
				0x200c, 0xb7, 0x300
			]) {
				expect(isIdentifierStart(code, true)).toBe(
					acornPort.isIdentifierStart(code, true)
				);
				expect(isIdentifierChar(code, true)).toBe(
					acornPort.isIdentifierChar(code, true)
				);
				expect(isIdentifierStart(code, false)).toBe(
					acornPort.isIdentifierStart(code, false)
				);
				expect(isIdentifierChar(code, false)).toBe(
					acornPort.isIdentifierChar(code, false)
				);
			}
			for (const code of [10, 13, 0x2028, 0x2029, 32, 0xa0]) {
				expect(isNewLine(code)).toBe(acornPort.isNewLine(code));
			}
		});

		it("reads numbers like acorn", () => {
			const {
				parser,
				toEstreeObject
			} = require("../../../lib/javascript/syntax");
			const source = fixture(
				"javascript",
				"parser-helpers-reads-numbers-like-acorn"
			);
			const program = /** @type {import("estree").Program} */ (
				toEstreeObject(parser.parseProgram(source, 0, { sourceType: "script" }))
			);
			/**
			 * @param {import("estree").Program} tree a program of expression statements
			 * @returns {import("estree").Literal["value"][]} each statement's literal value
			 */
			const values = (tree) =>
				tree.body.map(
					(statement) =>
						/** @type {import("estree").Literal} */ (
							/** @type {import("estree").ExpressionStatement} */ (statement)
								.expression
						).value
				);
			expect(values(program)).toEqual([8, 511, 1000, 1000.5]);
			expect(values(program)).toEqual(
				values(
					/** @type {import("estree").Program} */ (
						acorn.parse(source, {
							ecmaVersion: "latest",
							sourceType: "script"
						})
					)
				)
			);
		});

		it("exposes acorn's token tables", () => {
			expect(Object.keys(tokTypes).sort()).toEqual(
				Object.keys(acornPort.tokTypes).sort()
			);
			expect(Object.keys(keywordTypes).sort()).toEqual(
				Object.keys(acornPort.keywordTypes).sort()
			);
			const acornTokContextNames = Object.keys(acornPort.tokContexts).map(
				(name) =>
					name.replace(/_([a-z])/g, (_, character) => character.toUpperCase())
			);
			expect(Object.keys(tokContexts).sort()).toEqual(
				acornTokContextNames.sort()
			);
		});
	});
});

const {
	Field,
	Flag,
	NodeType,
	Part,
	SyntaxTree,
	WebpackParser
} = require("../../../lib/javascript/syntax-parser");

/**
 * @param {WrittenNode} node a parsed node, some children written already
 * @returns {EstreeNode} the node as `addEstree` takes it
 */
const asEstree = (node) => node;

/**
 * A parsed tree as plain data, whose children a test may replace by the ids
 * they were written as.
 * @param {AstValue} node a parsed node
 * @returns {WrittenNode} the same object
 */
const asWritten = (node) => /** @type {WrittenNode} */ (node);

// The options a build parses with, and the ones the minifier does.
const TREE_OPTION_SETS = [
	{
		ecmaVersion: /** @type {const} */ ("latest"),
		ranges: true,
		allowReturnOutsideFunction: true,
		allowAwaitOutsideFunction: true,
		importPhases: true
	},
	{
		ecmaVersion: /** @type {const} */ ("latest"),
		preserveParens: true,
		allowSuperOutsideMethod: true,
		importPhases: true
	}
];

const SCRIPT = fixture(
	"javascript",
	"syntax-tree-rebuilds-every-node-type-the-parser-makes"
);

const MODULE = fixture(
	"javascript",
	"syntax-tree-rebuilds-every-node-type-the-parser-makes-2"
);

const SKIPPED = new Set(["type", "start", "end", "range", "regex", "bigint"]);

/**
 * Writes a parsed tree into a `SyntaxTree` as a parser writing columns would.
 * @param {SyntaxTree} tree the tree
 * @param {WrittenNode} node the parsed node
 * @param {Set<string>} seen the types written so far
 * @returns {number} the node's id
 */
const write = (tree, node, seen) => {
	seen.add(node.type);
	const id = tree.add(
		/** @type {Record<string, number>} */ (NodeType)[node.type],
		/** @type {number} */ (node.start),
		/** @type {number} */ (node.end)
	);
	for (const key of Object.keys(node)) {
		if (SKIPPED.has(key)) continue;
		const value = node[key];
		if (Array.isArray(value)) {
			tree.set(
				id,
				key,
				value.map((item) =>
					item === null
						? null
						: write(tree, /** @type {WrittenNode} */ (item), seen)
				)
			);
		} else if (value && typeof value === "object" && "type" in value) {
			tree.set(id, key, write(tree, /** @type {WrittenNode} */ (value), seen));
		} else {
			tree.set(id, key, /** @type {TreeValue | undefined} */ (value));
		}
	}
	return id;
};

/**
 * @param {string} code the source
 * @returns {{ tree: SyntaxTree, node: number }} the tree and its first expression
 */
const writeExpression = (code) => {
	const tree = new SyntaxTree();
	const statement = /** @type {import("estree").ExpressionStatement} */ (
		estree(code, { ecmaVersion: "latest" }).body[0]
	);
	return {
		tree,
		node: write(tree, asWritten(statement.expression), new Set())
	};
};

describe("SyntaxTree", () => {
	it("rebuilds every node type the parser makes", () => {
		/** @type {Set<string>} */
		const seen = new Set();
		const tree = new SyntaxTree();
		for (const options of TREE_OPTION_SETS) {
			for (const [code, sourceType] of [
				[SCRIPT, "script"],
				[MODULE, "module"]
			]) {
				const program = estree(code, {
					...options,
					sourceType: /** @type {"script" | "module"} */ (sourceType)
				});
				tree.reset();
				const rebuilt = tree.estree(write(tree, asWritten(program), seen));
				expect(firstDifference(rebuilt, program, "Program")).toBeNull();
			}
		}
		// Every type the tree knows, so a new one fails until a fixture has it.
		expect(seen.size).toBe(73);
	});

	it("writes a parsed tree whose parts were written first", () => {
		for (const options of TREE_OPTION_SETS) {
			const tree = new SyntaxTree();
			const program = asWritten(estree(SCRIPT, options));
			/**
			 * Writes each function body under a node first, innermost first, the
			 * body standing as its id, as a parser writing as it goes leaves it.
			 * @param {WrittenNode} node a parsed node
			 * @returns {void}
			 */
			const writeBodies = (node) => {
				for (const key of Object.keys(node)) {
					const value = node[key];
					const children = Array.isArray(value) ? value : [value];
					for (const child of children) {
						if (child && typeof child === "object" && "type" in child) {
							writeBodies(/** @type {WrittenNode} */ (child));
						}
					}
				}
				const body = /** @type {WrittenNode} */ (node.body);
				if (/Function/.test(node.type) && body.type === "BlockStatement") {
					node.body = tree.addEstree(asEstree(body));
				}
			};
			writeBodies(program);
			// A statement of a list written first stands as its id too.
			program.body = /** @type {WrittenNode[]} */ (program.body).map(
				(statement, index) =>
					index % 2 === 0 ? tree.addEstree(asEstree(statement)) : statement
			);
			const rebuilt = tree.estree(tree.addEstree(asEstree(program)));
			expect(
				firstDifference(rebuilt, estree(SCRIPT, options), "Program")
			).toBeNull();
		}
	});

	it("writes an import or export an edition before attributes parsed", () => {
		const source = fixture(
			"javascript",
			"syntax-tree-writes-an-import-or-export-an-edition-before-attributes-parsed"
		);
		const program = estree(source, {
			ecmaVersion: 2020,
			sourceType: "module"
		});
		const tree = new SyntaxTree();
		const root = tree.addEstree(asEstree(asWritten(program)));
		for (let i = 0; i < 3; i++) {
			const statement = tree.field(i, Field.body, root);
			expect(tree.fieldCount(Field.attributes, statement)).toBe(0);
			expect(
				/** @type {import("estree").ImportDeclaration} */ (
					tree.estree(statement)
				).attributes
			).toEqual([]);
		}
	});

	it("builds a child's object when its field is first read, on the same object", () => {
		const { tree, node } = writeExpression(
			fixture(
				"javascript",
				"syntax-tree-builds-only-the-fields-asked-for-then-the-rest-on-the-same-object"
			)
		);
		const call = /** @type {Call} */ (tree.estree(node));
		// own keys in ESTree's order, each child read on first access
		expect(Object.keys(call)).toEqual([
			"type",
			"start",
			"end",
			"callee",
			"arguments",
			"optional"
		]);
		expect(/** @type {import("estree").Identifier} */ (call.callee).name).toBe(
			"f"
		);
		expect(call.callee).toBe(call.callee);
		expect(tree.estree(node)).toBe(call);
		expect(call.arguments).toBe(call.arguments);
		expect(
			call.arguments.map(
				(arg) => /** @type {import("estree").Identifier} */ (arg).name
			)
		).toEqual(["a", "b"]);
		expect(call.optional).toBe(false);
		expect(call.range).toEqual([0, 7]);
		call.range = [1, 6];
		expect(call.range).toEqual([1, 6]);
		// a field set replaces the child it read, and stays enumerable
		/** @type {import("estree").Identifier} */
		const callee = { type: "Identifier", name: "g" };
		call.callee = callee;
		expect(call.callee).toBe(callee);
		expect(Object.keys(call)).toContain("callee");
	});

	it("builds lazy objects equal to the eager ones", () => {
		for (const options of TREE_OPTION_SETS) {
			for (const [code, sourceType] of [
				[SCRIPT, "script"],
				[MODULE, "module"]
			]) {
				/**
				 * @returns {WrittenNode} the program, parsed afresh
				 */
				const parse = () =>
					asWritten(
						estree(code, {
							...options,
							sourceType: /** @type {"script" | "module"} */ (sourceType)
						})
					);
				const eagerTree = new SyntaxTree();
				const eager = eagerTree.estree(write(eagerTree, parse(), new Set()));
				const tree = new SyntaxTree();
				const root = write(tree, parse(), new Set());
				const lazy = /** @type {import("estree").Program} */ (
					tree.lazyEstree(root)
				);
				expect(tree.nodeOf(lazy)).toBe(root);
				expect(tree.estree(root)).toBe(lazy);
				// a node left unread until the tree is gone reads copied columns
				const unread = /** @type {import("estree").Node} */ (
					tree.estree(tree.field(0, Field.body, root))
				);
				expect(firstDifference(lazy, eager, "Program")).toBeNull();
				tree.release();
				expect(
					firstDifference(
						unread,
						/** @type {import("estree").Program} */ (eager).body[0],
						"Program.body[0]"
					)
				).toBeNull();
			}
		}
	});

	it("builds a lazy object's child once it is read, and maps it back", () => {
		const { tree, node } = writeExpression(
			fixture(
				"javascript",
				"syntax-tree-builds-only-the-fields-asked-for-then-the-rest-on-the-same-object"
			)
		);
		const call = /** @type {Call} */ (tree.lazyEstree(node));
		// children live on the prototype until read, so they are no own keys
		expect(Object.keys(call)).not.toContain("callee");
		expect(call.callee).toBe(call.callee);
		expect(tree.nodeOf(call.callee)).toBe(tree.field(0, Field.callee, node));
		expect(tree.nodeOf({ type: "Identifier", name: "f" })).toBe(0);
		/** @type {import("estree").Identifier} */
		const callee = { type: "Identifier", name: "g" };
		call.callee = callee;
		expect(call.callee).toBe(callee);
		expect(tree.lazyEstree(0)).toBeNull();
		// resetting the tree leaves a made object reading its own copy
		tree.reset();
		expect(
			call.arguments.map(
				(arg) => /** @type {import("estree").Identifier} */ (arg).name
			)
		).toEqual(["a", "b"]);
		expect(new SyntaxTree().nodeOf(call)).toBe(0);
		// an object `toEstreeObject` made first is not served
		const other = writeExpression(
			fixture(
				"javascript",
				"syntax-tree-builds-only-the-fields-asked-for-then-the-rest-on-the-same-object"
			)
		);
		const eager = other.tree.estree(other.node);
		const lazy = /** @type {Call} */ (other.tree.lazyEstree(other.node));
		expect(lazy).not.toBe(eager);
		expect(other.tree.nodeOf(lazy)).toBe(other.node);
		expect(lazy.arguments).toHaveLength(2);
		// a tree whose lazy objects were never made has none to hand columns to
		const empty = new SyntaxTree();
		expect(empty.lazyEstree(0)).toBeNull();
		empty.release();
		expect(empty.nodeOf(call)).toBe(0);
	});

	it("reads children, legacy assert and pinned nodes of a tree and a view", () => {
		const {
			LEGACY_ASSERT_ATTRIBUTES,
			lazyObjectOfSource,
			parseProgram,
			takeParsedTree,
			toEstreeObject
		} = require("../../../lib/javascript/syntax-parser");
		const source = fixture(
			"javascript",
			"syntax-tree-reads-children-legacy-assert-and-pinned-nodes-of-a-tree-and-a-view"
		);
		const program = /** @type {number} */ (
			parseProgram(source, 0, { sourceType: "module" })
		);
		const tree = /** @type {SyntaxTree} */ (takeParsedTree());
		const first = tree.field(0, Field.body, program);
		const second = tree.field(1, Field.body, program);
		expect([tree.legacyAssert(first), tree.legacyAssert(second)]).toEqual([
			true,
			false
		]);
		/** @type {number[]} */
		const children = [];
		tree.pushChildren(program, children);
		expect(children).toEqual([first, second]);
		expect(tree.object(first)).toBe(tree.estree(first));
		/**
		 * @param {number} node an import
		 * @returns {boolean | undefined} whether its attributes are marked as a legacy `assert`
		 */
		const legacyMark = (node) =>
			/** @type {import("estree").ImportAttribute[] & { [key: symbol]: boolean | undefined }} */ (
				/** @type {import("estree").ImportDeclaration} */ (tree.estree(node))
					.attributes
			)[LEGACY_ASSERT_ATTRIBUTES];
		expect(legacyMark(first)).toBe(true);
		expect(legacyMark(second)).toBeUndefined();
		// a pinned source is copied on release, so it reads after the tree is reused
		const pinned = tree.pinSource();
		tree.release();
		parseProgram(
			fixture(
				"javascript",
				"syntax-tree-reads-children-legacy-assert-and-pinned-nodes-of-a-tree-and-a-view-2"
			),
			0,
			{ sourceType: "module" }
		);
		/** @type {SyntaxTree} */ (takeParsedTree()).release();
		expect(
			/** @type {import("estree").ImportDeclaration} */ (
				lazyObjectOfSource(pinned, first)
			).source.value
		).toBe("./a");
	});

	it("marks legacy assert on an export-all declaration", () => {
		const { parseProgram, takeParsedTree } =
			require("../../../lib/javascript/syntax").parser;
		const program = /** @type {number} */ (
			parseProgram(
				fixture(
					"javascript",
					"syntax-tree-marks-legacy-assert-on-an-export-all"
				),
				0,
				{ sourceType: "module" }
			)
		);
		const tree = /** @type {SyntaxTree} */ (takeParsedTree());
		const declarations = [0, 1].map((index) =>
			tree.field(index, Field.body, program)
		);
		expect(declarations.map((node) => tree.legacyAssert(node))).toEqual([
			true,
			false
		]);
		expect(tree.name(tree.field(0, Field.exported, declarations[1]))).toBe("b");
		tree.release();
	});

	it("marks legacy assert on a re-export, and writes one an edition before attributes parsed", () => {
		const { parseProgram, takeParsedTree } =
			require("../../../lib/javascript/syntax").parser;
		const source = fixture(
			"javascript",
			"syntax-tree-marks-legacy-assert-on-a-re-export-and-writes-one-an-edition-before"
		);
		const program = /** @type {number} */ (
			parseProgram(source, 0, { sourceType: "module" })
		);
		const tree = /** @type {SyntaxTree} */ (takeParsedTree());
		expect(
			[0, 1].map((index) =>
				tree.legacyAssert(tree.field(index, Field.body, program))
			)
		).toEqual([true, false]);
		tree.release();

		const before = /** @type {number} */ (
			parseProgram(
				fixture(
					"javascript",
					"syntax-tree-marks-legacy-assert-on-a-re-export-and-writes-one-an-edition-before-2"
				),
				0,
				{
					sourceType: "module",
					ecmaVersion: 2020
				}
			)
		);
		const written = /** @type {SyntaxTree} */ (takeParsedTree());
		const declaration = written.field(0, Field.body, before);
		expect(written.type(declaration)).toBe(NodeType.ExportNamedDeclaration);
		expect(written.legacyAssert(declaration)).toBe(false);
		expect(written.type(written.field(0, Field.specifiers, declaration))).toBe(
			NodeType.ExportSpecifier
		);
		written.release();
	});

	it("marks legacy assert on a star re-export, and writes one an edition before attributes parsed", () => {
		const { parseProgram, takeParsedTree } =
			require("../../../lib/javascript/syntax").parser;
		const program = /** @type {number} */ (
			parseProgram(
				fixture(
					"javascript",
					"syntax-tree-marks-legacy-assert-on-an-export-all"
				),
				0,
				{ sourceType: "module" }
			)
		);
		const tree = /** @type {SyntaxTree} */ (takeParsedTree());
		expect(
			[0, 1].map((index) =>
				tree.legacyAssert(tree.field(index, Field.body, program))
			)
		).toEqual([true, false]);
		tree.release();

		const before = /** @type {number} */ (
			parseProgram(
				fixture(
					"javascript",
					"syntax-tree-marks-legacy-assert-on-a-star-re-export-and-writes-one-an-edition-before-2"
				),
				0,
				{ sourceType: "module", ecmaVersion: 2020 }
			)
		);
		const written = /** @type {SyntaxTree} */ (takeParsedTree());
		const declaration = written.field(0, Field.body, before);
		expect(written.type(declaration)).toBe(NodeType.ExportAllDeclaration);
		expect(written.legacyAssert(declaration)).toBe(false);
		expect(written.fieldCount(Field.attributes, declaration)).toBe(0);
		written.release();
	});

	it("ends an ES5 do-while and checks an ES5 object literal by ES5's rules", () => {
		const { parseProgram, takeParsedTree } =
			require("../../../lib/javascript/syntax").parser;
		/**
		 * @param {string} code an ES5 script
		 * @returns {number[]} the types of its first two statements
		 */
		const types = (code) => {
			const program = /** @type {number} */ (
				parseProgram(code, 0, { sourceType: "script", ecmaVersion: 5 })
			);
			const tree = /** @type {SyntaxTree} */ (takeParsedTree());
			const result = [0, 1].map((index) =>
				tree.type(tree.field(index, Field.body, program))
			);
			tree.release();
			return result;
		};
		// before ES2015 a do-while needs its semicolon or a line break
		expect(
			types(
				fixture(
					"javascript",
					"syntax-tree-ends-an-es5-do-while-and-checks-an-es5-object-literal-by-es5-s-rules"
				)
			)
		).toEqual([NodeType.DoWhileStatement, NodeType.ExpressionStatement]);
		expect(() =>
			types(
				fixture(
					"javascript",
					"syntax-tree-ends-an-es5-do-while-and-checks-an-es5-object-literal-by-es5-s-rules-2"
				)
			)
		).toThrow(/Unexpected token/);
		// ES5 allows a repeated data property only outside strict mode
		expect(
			types(
				fixture(
					"javascript",
					"syntax-tree-ends-an-es5-do-while-and-checks-an-es5-object-literal-by-es5-s-rules-3"
				)
			)
		).toEqual([NodeType.ExpressionStatement, NodeType.ExpressionStatement]);
		expect(() =>
			types(
				fixture(
					"javascript",
					"syntax-tree-ends-an-es5-do-while-and-checks-an-es5-object-literal-by-es5-s-rules-4"
				)
			)
		).toThrow(/Redefinition of property/);
	});

	it("skips holes and empty fields when pushing children", () => {
		const {
			fromEstreeObject,
			parseProgram,
			takeParsedTree,
			toEstreeObject
		} = require("../../../lib/javascript/syntax-parser");
		const code = fixture(
			"javascript",
			"syntax-tree-skips-holes-and-empty-fields-when-pushing-children"
		);
		const program = /** @type {number} */ (
			parseProgram(code, 0, { sourceType: "module" })
		);
		const tree = /** @type {SyntaxTree} */ (takeParsedTree());
		const array = tree.field(
			0,
			Field.expression,
			tree.field(0, Field.body, program)
		);
		/** @type {number[]} */
		const children = [];
		tree.pushChildren(array, children);
		expect(children.map((child) => tree.type(child))).toEqual([
			NodeType.Identifier,
			NodeType.MemberExpression
		]);
		// no node type has the id 0, and a name holds no node
		/** @type {number[]} */
		const none = [];
		tree.pushChildren(0, none);
		tree.pushChildren(children[0], none);
		expect(none).toEqual([]);
		tree.release();

		// legacy `assert` is kept on each export an ESTree program is written with
		const source = fixture(
			"javascript",
			"syntax-tree-skips-holes-and-empty-fields-when-pushing-children-2"
		);
		const module = /** @type {import("estree").Program} */ (
			toEstreeObject(parseProgram(source, 0, { sourceType: "module" }))
		);
		const statements =
			/** @type {{ attributes?: import("estree").ImportAttribute[] }[]} */ (
				module.body
			);
		// an edition before import attributes leaves them off
		delete statements[2].attributes;
		delete statements[3].attributes;
		const root = fromEstreeObject(module, source);
		const written = /** @type {SyntaxTree} */ (takeParsedTree());
		written.lazyEstree(root);
		expect(
			[0, 1, 2, 3].map((index) =>
				written.legacyAssert(written.field(index, Field.body, root))
			)
		).toEqual([true, true, false, false]);
		// a local export has no declaration, the field the walk skips
		/** @type {number[]} */
		const exportChildren = [];
		written.pushChildren(written.field(3, Field.body, root), exportChildren);
		expect(exportChildren.map((child) => written.type(child))).toEqual([
			NodeType.ExportSpecifier
		]);
		written.release();
	});

	it("parses into its own tree when a hashbang callback parses again", () => {
		const {
			parseProgram,
			takeParsedTree
		} = require("../../../lib/javascript/syntax-parser");
		const program = parseProgram(
			fixture(
				"javascript",
				"syntax-tree-parses-into-its-own-tree-when-a-hashbang-callback-parses-again"
			),
			0,
			{
				sourceType: "module",
				onComment: () => {
					parseProgram(
						fixture(
							"javascript",
							"syntax-tree-parses-into-its-own-tree-when-a-hashbang-callback-parses-again-2"
						),
						0,
						{ sourceType: "module" }
					);
				}
			}
		);
		expect(typeof program).toBe("number");
		const tree = /** @type {SyntaxTree} */ (takeParsedTree());
		const estree = /** @type {import("estree").Program} */ (
			tree.lazyEstree(/** @type {number} */ (program))
		);
		const [statement] = /** @type {import("estree").ExpressionStatement[]} */ (
			estree.body
		);
		expect(
			/** @type {import("estree").Identifier} */ (
				/** @type {import("estree").CallExpression} */ (statement.expression)
					.callee
			).name
		).toBe("foo");
		tree.release();
		// the nested parse leaves the outer one its own options too
		const script = parseProgram(
			fixture(
				"javascript",
				"syntax-tree-parses-into-its-own-tree-when-a-hashbang-callback-parses-again-3"
			),
			0,
			{
				sourceType: "auto",
				onComment: () => {
					parseProgram(
						fixture(
							"javascript",
							"syntax-tree-parses-into-its-own-tree-when-a-hashbang-callback-parses-again-2"
						),
						0,
						{ sourceType: "module" }
					);
				}
			}
		);
		expect(typeof script).toBe("number");
		/** @type {SyntaxTree} */ (takeParsedTree()).release();
	});

	it("keeps its records when a token callback parses again", () => {
		const {
			parseProgram,
			toEstreeObject
		} = require("../../../lib/javascript/syntax-parser");
		const source = fixture(
			"javascript",
			"syntax-tree-keeps-its-records-when-a-token-callback-parses-again"
		);
		const program = parseProgram(source, 0, {
			sourceType: "module",
			onToken: (token) => {
				if (token.value !== "marker") return;
				parseProgram(
					fixture(
						"javascript",
						"syntax-tree-keeps-its-records-when-a-token-callback-parses-again-2"
					),
					0,
					{ sourceType: "module" }
				);
			}
		});
		expect(plain(toEstreeObject(program))).toEqual(
			plain(
				acorn.parse(source, { ecmaVersion: "latest", sourceType: "module" })
			)
		);
	});

	it("copies a large tree's columns for its lazy objects and frees its own", () => {
		const {
			parseProgram,
			takeParsedTree
		} = require("../../../lib/javascript/syntax-parser");
		parseProgram(
			fixture(
				"javascript",
				"syntax-tree-copies-a-large-tree-s-columns-for-its-lazy-objects-and-frees-its-own"
			),
			0,
			{ sourceType: "script" }
		);
		const tree = /** @type {SyntaxTree} */ (takeParsedTree());
		const program = /** @type {import("estree").Program} */ (
			tree.lazyEstree(tree._nodeCount)
		);
		const types = tree._types;
		tree.release();
		expect(program.body).toHaveLength(140000);
		expect(
			/** @type {import("estree").ExpressionStatement} */ (program.body[139999])
				.expression
		).toMatchObject({ type: "Identifier", name: "a", start: 279998 });
		// the objects read a copy, so the tree's own columns are freed where
		// `ArrayBuffer#transfer` exists
		if (
			typeof (/** @type {TransferableBuffer} */ (types.buffer).transfer) ===
			"function"
		) {
			expect(types.byteLength).toBe(0);
		}
		// a release sizes the next tree after this one: size it back down
		parseProgram(
			fixture(
				"javascript",
				"javascript-minifier-mangling-a-syntax-tree-should-refuse-a-node-its-scope"
			),
			0,
			{ sourceType: "script" }
		);
		/** @type {SyntaxTree} */ (takeParsedTree()).release();
	});

	it("starts a large tree's values at the last one's length", () => {
		const {
			parseProgram,
			takeParsedTree
		} = require("../../../lib/javascript/syntax-parser");
		// more values than a released tree keeps for the next one
		const source = fixture(
			"javascript",
			"syntax-tree-copies-a-large-tree-s-columns-for-its-lazy-objects-and-frees-its-own"
		).repeat(2);
		for (let i = 0; i < 2; i++) {
			const program = /** @type {number} */ (
				parseProgram(source, 0, { sourceType: "script" })
			);
			const tree = /** @type {SyntaxTree} */ (takeParsedTree());
			expect(tree.fieldCount(Field.body, program)).toBe(280000);
			const last = tree.field(
				0,
				Field.expression,
				tree.field(279999, Field.body, program)
			);
			expect(tree.name(last)).toBe("a");
			expect(tree.start(last)).toBe(559998);
			tree.release();
		}
		// a release sizes the next tree after this one: size it back down
		parseProgram(
			fixture(
				"javascript",
				"javascript-minifier-mangling-a-syntax-tree-should-refuse-a-node-its-scope"
			),
			0,
			{ sourceType: "script" }
		);
		/** @type {SyntaxTree} */ (takeParsedTree()).release();
	});

	it("reads a literal's regex and bigint forms", () => {
		const regex = writeExpression(
			fixture(
				"javascript",
				"reg-exp-validator-rejects-and-accepts-the-same-patterns-as-acorn-at-ecma-version"
			)
		);
		const literal = /** @type {import("estree").RegExpLiteral} */ (
			regex.tree.estree(regex.node)
		);
		expect(literal.regex).toEqual({ pattern: "a", flags: "g" });
		const bigint = writeExpression(
			fixture(
				"javascript",
				"syntax-tree-reads-a-literal-s-regex-and-bigint-forms-when-asked-for-alone"
			)
		);
		expect(
			/** @type {import("estree").BigIntLiteral} */ (
				bigint.tree.estree(bigint.node)
			).bigint
		).toBe("10");
	});

	it("clears a flag and starts over after reset", () => {
		const tree = new SyntaxTree();
		const member = tree.add(NodeType.MemberExpression, 0, 4);
		tree.set(member, "computed", true);
		tree.set(member, "computed", false);
		const before = /** @type {import("estree").MemberExpression} */ (
			tree.estree(member)
		);
		expect(before.computed).toBe(false);
		tree.reset();
		expect(tree.add(NodeType.ThisExpression, 0, 4)).toBe(member);
		expect(tree.type(member)).toBe(NodeType.ThisExpression);
		expect(tree.estree(member)).not.toBe(before);
		expect(tree.estree(0)).toBeNull();
	});

	it("reads a field never set, or set to none, as empty", () => {
		const tree = new SyntaxTree();
		const block = tree.add(NodeType.BlockStatement, 0, 2);
		const name = tree.add(NodeType.Identifier, 0, 1);
		tree.set(name, "name", null);
		const statement = tree.add(NodeType.ExpressionStatement, 0, 2);
		tree.set(statement, "directive", undefined);
		expect(
			/** @type {import("estree").BlockStatement} */ (tree.estree(block)).body
		).toEqual([]);
		expect(
			/** @type {import("estree").Identifier} */ (tree.estree(name)).name
		).toBeNull();
		expect(
			"directive" in
				/** @type {import("estree").Node} */ (tree.estree(statement))
		).toBe(false);
		const literal = tree.add(NodeType.Literal, 0, 1);
		expect(tree.name(name)).toBe("");
		expect(tree.value(literal)).toBe("");
		expect(tree.textOf(Part.directive, statement)).toBeNull();
		expect(tree.fieldCount(Field.expression, statement)).toBe(0);
		// an object with a string field of none writes it as never set
		const copied = tree.addEstree({
			type: "Identifier",
			start: 0,
			end: 1,
			name: null
		});
		expect(tree.name(copied)).toBe("");
	});

	it("writes a list of nodes written first", () => {
		const tree = new SyntaxTree();
		const items = [
			tree.addValueNode(NodeType.Identifier, 1, 2, "a"),
			tree.addValueNode(NodeType.Identifier, 4, 5, "b")
		];
		const array = tree.addNode(
			NodeType.ArrayExpression,
			0,
			6,
			0,
			tree.addList(items, 2)
		);
		expect(plain(tree.estree(array))).toEqual(
			plain(
				acorn.parseExpressionAt(
					fixture(
						"javascript",
						"syntax-tree-writes-a-list-of-nodes-written-first"
					),
					0,
					{ ecmaVersion: "latest" }
				)
			)
		);
	});

	it("writes the offsets of a node that has only a range", () => {
		const tree = new SyntaxTree();
		const program = tree.addEstree({
			type: "Program",
			range: [0, 3],
			sourceType: "script",
			body: [
				{
					type: "ExpressionStatement",
					range: [1, 3],
					expression: { type: "Identifier", range: [1, 2], name: "a" }
				}
			]
		});
		const statement = tree.field(0, Field.body, program);
		expect(tree.range(program)).toEqual([0, 3]);
		expect(tree.range(statement)).toEqual([1, 3]);
		expect(tree.range(tree.field(0, Field.expression, statement))).toEqual([
			1, 2
		]);
	});

	it("builds a tree whose parents were written before their children", () => {
		const tree = new SyntaxTree();
		const array = tree.add(NodeType.ArrayExpression, 0, 3);
		const unary = tree.add(NodeType.UnaryExpression, 0, 3);
		const name = tree.addValueNode(NodeType.Identifier, 2, 3, "a");
		tree.set(unary, "operator", "!");
		tree.set(unary, "prefix", true);
		tree.set(unary, "argument", name);
		tree.set(array, "elements", [unary]);
		const statement = tree.add(NodeType.ExpressionStatement, 0, 3);
		tree.set(statement, "expression", array);
		const object = /** @type {import("estree").ExpressionStatement} */ (
			tree.estree(statement)
		);
		const element = /** @type {import("estree").UnaryExpression} */ (
			/** @type {import("estree").ArrayExpression} */ (object.expression)
				.elements[0]
		);
		expect(
			/** @type {import("estree").Identifier} */ (element.argument).name
		).toBe("a");
	});

	it("builds a tree nested deeper than the call stack", () => {
		const tree = new SyntaxTree();
		let node = tree.add(NodeType.Identifier, 0, 1);
		tree.set(node, "name", "a");
		for (let i = 0; i < 100000; i++) {
			const unary = tree.add(NodeType.UnaryExpression, 0, 1);
			tree.set(unary, "operator", "!");
			tree.set(unary, "prefix", true);
			tree.set(unary, "argument", node);
			node = unary;
		}
		let object = /** @type {import("estree").Expression} */ (tree.estree(node));
		while (object.type === "UnaryExpression") object = object.argument;
		expect(/** @type {import("estree").Identifier} */ (object).name).toBe("a");
	});

	it("reads a node as the CSS and HTML paths read theirs", () => {
		const { tree, node } = writeExpression(
			fixture(
				"javascript",
				"syntax-tree-reads-a-node-as-the-css-and-html-paths-read-theirs"
			)
		);
		expect(tree.type(node)).toBe(NodeType.CallExpression);
		expect(tree.range(node)).toEqual([0, 19]);
		expect(tree.flag(Flag.optional, node)).toBe(false);
		const callee = tree.field(0, Field.callee, node);
		expect(tree.fieldCount(Field.callee, node)).toBe(1);
		expect(tree.field(1, Field.callee, node)).toBe(0);
		expect(tree.type(callee)).toBe(NodeType.MemberExpression);
		expect(tree.flag(Flag.computed, callee)).toBe(true);
		expect(tree.flag(Flag.optional, callee)).toBe(false);
		expect(tree.name(tree.field(0, Field.object, callee))).toBe("a");
		expect(tree.fieldCount(Field.arguments, node)).toBe(3);
		const regex = tree.field(1, Field.arguments, node);
		expect(tree.value(regex)).toEqual(/x/g);
		expect(tree.textOf(Part.raw, regex)).toBe("/x/g");
		expect(tree.start(regex)).toBe(8);
		expect(tree.end(regex)).toBe(12);
		expect(tree.field(3, Field.arguments, node)).toBe(0);
		expect(tree.fieldCount(Field.body, node)).toBe(0);
		expect(tree.field(0, Field.body, node)).toBe(0);
		expect(tree.name(node)).toBe("");
		expect(tree.value(node)).toBe("");
		expect(tree.textOf(Part.operator, node)).toBeNull();
		const spread = tree.field(2, Field.arguments, node);
		expect(tree.name(tree.field(0, Field.argument, spread))).toBe("c");
	});

	/**
	 * @param {SyntaxTree} tree the tree to write
	 * @param {string} source the source
	 * @returns {number} its program
	 */
	const parseInto = (tree, source) =>
		/** @type {number} */ (
			new WebpackParser(
				{ ecmaVersion: "latest", syntaxTree: tree },
				source
			).parse()
		);

	it("hands a small tree's columns to the next tree, cleared", () => {
		const tree = new SyntaxTree();
		parseInto(
			tree,
			fixture(
				"javascript",
				"syntax-tree-hands-a-small-tree-s-columns-to-the-next-tree-cleared"
			)
		);
		const types = tree._types;
		const values = tree._values;
		tree.release();
		// kept, with its columns, for the next parse, and holding nothing now
		expect([tree._nodeCount, tree._valueCount, tree._listCount]).toEqual([
			0, 0, 0
		]);
		expect(values.every((value) => value === undefined)).toBe(true);
		const next = new SyntaxTree();
		expect(next._types).toBe(types);
		expect(next._values).toBe(values);
		const source = fixture(
			"javascript",
			"syntax-tree-hands-a-small-tree-s-columns-to-the-next-tree-cleared-2"
		);
		const program = parseInto(next, source);
		const fresh = new SyntaxTree();
		expect(next.estree(program)).toEqual(
			fresh.estree(parseInto(fresh, source))
		);
		next.release();
	});

	it("keeps a list's items while an item written into it grows the column", () => {
		/**
		 * @param {string} source a module
		 * @returns {[SyntaxTree, number]} its tree and program
		 */
		const parseModule = (source) => {
			const tree = new SyntaxTree();
			const program = /** @type {number} */ (
				new WebpackParser(
					{
						ecmaVersion: "latest",
						sourceType: "module",
						syntaxTree: tree
					},
					source
				).parse()
			);
			return [tree, program];
		};
		// Large enough to be let go, it leaves the next tree its list room exactly:
		// the body's list fits, and the export's one more name does not.
		parseModule(
			fixture(
				"javascript",
				"syntax-tree-keeps-a-list-s-items-while-an-item-written-into-it-grows-the-column"
			)
		)[0].release();
		const [tree, program] = parseModule(
			fixture(
				"javascript",
				"syntax-tree-keeps-a-list-s-items-while-an-item-written-into-it-grows-the-column-2"
			)
		);
		const last = tree.field(
			tree.fieldCount(Field.body, program) - 1,
			Field.body,
			program
		);
		expect(tree.type(last)).toBe(NodeType.ExportNamedDeclaration);
		/** @type {string[]} */
		const names = [];
		for (let i = 0; i < tree.fieldCount(Field.specifiers, last); i++) {
			const specifier = tree.field(i, Field.specifiers, last);
			names.push(tree.name(tree.field(0, Field.local, specifier)));
		}
		expect(names).toEqual(["a", "b"]);
		tree.release();
	});

	it("lets go of a large tree's columns, and the next grows to its size", () => {
		const tree = new SyntaxTree();
		parseInto(
			tree,
			fixture(
				"javascript",
				"syntax-tree-copies-a-large-tree-s-columns-for-its-lazy-objects-and-frees-its-own"
			)
		);
		const types = tree._types;
		const nodes = tree._nodeCount;
		tree.release();
		// A runtime that transfers an ArrayBuffer frees the old one at once.
		const detached =
			typeof (
				/** @type {TransferableBuffer} */ (new ArrayBuffer(0)).transfer
			) === "function";
		expect(types.byteLength === 0).toBe(detached);
		const next = new SyntaxTree();
		expect(next._types).not.toBe(types);
		next.add(NodeType.Identifier, 0, 1);
		expect(next._types.length).toBe(nodes + 1);
	});

	it("sizes the columns once when it writes an ESTree program in two passes", () => {
		const reserve = jest.spyOn(SyntaxTree.prototype, "reserve");
		const written = new SyntaxTree();
		try {
			written._addEstreeInOrder(
				{
					type: "Program",
					sourceType: "script",
					start: 0,
					end: 2,
					body: [
						{
							type: "ExpressionStatement",
							start: 0,
							end: 2,
							expression: { type: "Identifier", start: 0, end: 1, name: "a" }
						}
					]
				},
				"a;",
				false
			);
			expect(reserve).toHaveBeenCalledTimes(1);
			expect(reserve.mock.calls[0][0]).toBe(3);
		} finally {
			reserve.mockRestore();
			written.release();
		}
		const tree = new SyntaxTree();
		tree.reserve(10, 20, 3, 5);
		expect(tree._types.length).toBeGreaterThan(10);
		expect(tree._slots.length).toBeGreaterThanOrEqual(20);
		expect(tree._listStarts.length).toBeGreaterThan(3);
		expect(tree._listItems.length).toBeGreaterThanOrEqual(5);
		const types = tree._types;
		tree.reserve(1, 1, 1, 1);
		expect(tree._types).toBe(types);
		tree.release();
	});

	it("refuses an unknown type or field", () => {
		const tree = new SyntaxTree();
		expect(() => tree.add(0, 0, 1)).toThrow(/Unknown node type/);
		expect(() => tree.addEstree({ type: "Unknown", start: 0, end: 1 })).toThrow(
			/Unknown node type Unknown/
		);
		const node = tree.add(NodeType.Identifier, 0, 1);
		expect(() => tree.set(node, "value", 1)).toThrow(/has no field value/);
	});

	describe("the compiled ESTree writer", () => {
		/**
		 * Writes an object both ways and expects the same columns.
		 * @param {EstreeNode} object the ESTree object
		 * @param {string} input the source its offsets point into
		 * @param {boolean=} skipUnknown whether unknown children write as no node
		 * @returns {number} the node the compiled writer wrote
		 */
		const expectSameWrite = (object, input, skipUnknown = false) => {
			const compiled = new SyntaxTree();
			const twoPass = new SyntaxTree();
			try {
				const node = compiled.addEstree(object, input, skipUnknown);
				expect(twoPass._addEstreeInOrder(object, input, skipUnknown)).toBe(
					node
				);
				expect(compiled._nodeCount).toBe(twoPass._nodeCount);
				for (const column of /** @type {const} */ ([
					"_types",
					"_starts",
					"_ends",
					"_flags",
					"_bases"
				])) {
					expect(
						Array.from(
							/** @type {Int32Array} */ (compiled[column]).subarray(
								0,
								compiled._nodeCount + 1
							)
						)
					).toEqual(
						Array.from(
							/** @type {Int32Array} */ (twoPass[column]).subarray(
								0,
								twoPass._nodeCount + 1
							)
						)
					);
				}
				expect(
					Array.from(compiled._slots.subarray(0, compiled._slotTop))
				).toEqual(Array.from(twoPass._slots.subarray(0, twoPass._slotTop)));
				expect(
					Array.from(compiled._listItems.subarray(0, compiled._listItemTop))
				).toEqual(
					Array.from(twoPass._listItems.subarray(0, twoPass._listItemTop))
				);
				expect(compiled._values.slice(0, compiled._valueCount)).toEqual(
					twoPass._values.slice(0, twoPass._valueCount)
				);
				return node;
			} finally {
				compiled.release();
				twoPass.release();
			}
		};

		it("writes the same tree as the two-pass write for real programs", () => {
			for (const file of [
				"lib/javascript/JavascriptParser.js",
				"test/configCases/parsing/no-estree-objects/syntax.js"
			]) {
				const input = fs.readFileSync(
					path.resolve(__dirname, "../../..", file),
					"utf8"
				);
				expectSameWrite(
					asWritten(
						acorn.parse(input, {
							ecmaVersion: "latest",
							sourceType: file.includes("no-estree-objects")
								? "module"
								: "script",
							allowReturnOutsideFunction: true,
							allowHashBang: true,
							ranges: true
						})
					),
					input
				);
			}
			const module = fixture(
				"javascript",
				"syntax-tree-the-compiled-estree-writer-writes-the-same-tree-as-the-two-pass"
			);
			expectSameWrite(
				asWritten(
					acorn.parse(module, {
						ecmaVersion: "latest",
						sourceType: "module",
						ranges: true
					})
				),
				module
			);
		});

		it("writes every node type it knows, with no field set", () => {
			for (const type of Object.keys(NodeType)) {
				expectSameWrite({ type, start: 1, end: 2 }, "abc");
			}
		});

		it("hands a chain nested past its recursion to the two-pass write", () => {
			/** @type {EstreeNode} */
			let expression = {
				type: "Identifier",
				start: 0,
				end: 1,
				name: "a"
			};
			for (let i = 0; i < 3000; i++) {
				expression = {
					type: "BinaryExpression",
					start: 0,
					end: 3 + i * 2,
					operator: "+",
					left: expression,
					right: {
						type: "Identifier",
						start: 2 + i * 2,
						end: 3 + i * 2,
						name: "b"
					}
				};
			}
			const twoPass = jest.spyOn(SyntaxTree.prototype, "_addEstreeInOrder");
			try {
				expectSameWrite(expression, "");
				// the compiled write hands one subtree over; the comparison writes once
				expect(twoPass.mock.calls.length).toBeGreaterThan(1);
			} finally {
				twoPass.mockRestore();
			}
		});

		it("writes an unknown child as no node only when asked, a raw from the source and an id as written", () => {
			const program = {
				type: "ExpressionStatement",
				start: 0,
				end: 3,
				expression: { type: "JSXElement", start: 0, end: 3 }
			};
			expect(() => new SyntaxTree().addEstree(program, "<a>")).toThrow(
				/Unknown node type JSXElement/
			);
			expectSameWrite(program, "<a>", true);
			expectSameWrite({ type: "Literal", start: 0, end: 2, value: 12 }, "12");
			expectSameWrite({ type: "Literal", start: 5, end: 9, value: "ab" }, "");
			const shared = { type: "Identifier", start: 9, end: 10, name: "a" };
			expectSameWrite(
				{
					type: "ImportSpecifier",
					start: 9,
					end: 10,
					imported: shared,
					local: shared
				},
				""
			);
			const tree = new SyntaxTree();
			try {
				const written = tree.add(NodeType.Identifier, 0, 1);
				const statement = tree.addEstree({
					type: "ExpressionStatement",
					start: 0,
					end: 1,
					expression: written
				});
				const { Field } = require("../../../lib/javascript/syntax-parser");
				expect(tree.field(0, Field.expression, statement)).toBe(written);
			} finally {
				tree.release();
			}
		});

		it("marks an import written with `assert`", () => {
			const {
				LEGACY_ASSERT_ATTRIBUTES
			} = require("../../../lib/javascript/syntax-parser");
			const attributes = Object.assign([], {
				[LEGACY_ASSERT_ATTRIBUTES]: true
			});
			const node = {
				type: "ImportDeclaration",
				start: 0,
				end: 10,
				specifiers: [],
				source: { type: "Literal", start: 7, end: 10, value: "a", raw: "'a'" },
				attributes
			};
			expectSameWrite(node, "");
			const tree = new SyntaxTree();
			try {
				expect(tree.legacyAssert(tree.addEstree(node))).toBe(true);
			} finally {
				tree.release();
			}
		});
	});

	it("hands a tree's columns on to the next tree once only, and lets go of a large tree's values", () => {
		const first = new SyntaxTree();
		parseInto(
			first,
			fixture(
				"javascript",
				"syntax-tree-hands-a-tree-s-columns-on-to-the-next-tree-once-only"
			)
		);
		const second = new SyntaxTree();
		parseInto(
			second,
			fixture(
				"javascript",
				"syntax-tree-hands-a-tree-s-columns-on-to-the-next-tree-once-only-2"
			)
		);
		const types = second._types;
		first.release();
		// The spare is taken, so this tree's columns are not handed on.
		second.release();
		expect(new SyntaxTree()._types).not.toBe(types);
		const large = new SyntaxTree();
		parseInto(
			large,
			fixture(
				"javascript",
				"syntax-tree-hands-a-tree-s-columns-on-to-the-next-tree-once-only-3"
			)
		);
		const values = large._values;
		large.release();
		expect(new SyntaxTree()._values).not.toBe(values);
	});
});

describe("JavaScript SourceProcessor", () => {
	const SourceProcessor = require("../../../lib/util/SourceProcessor");
	const javascriptLanguage = require("../../../lib/javascript/language");

	/** @typedef {import("../../../lib/javascript/syntax-parser").JavascriptPath} JavascriptPath */

	it("walks past an array's holes, and says it walks while it does", () => {
		const {
			isWalkingSyntaxTree
		} = require("../../../lib/javascript/syntax-parser");
		/** @type {(string | boolean)[]} */
		const seen = [];
		new SourceProcessor(javascriptLanguage)
			.use({
				[NodeType.Identifier]: (path) => {
					seen.push(path.name(), isWalkingSyntaxTree());
				}
			})
			.processSync(
				fixture(
					"javascript",
					"javascript-source-processor-walks-past-an-array-s-holes-and-says-it-walks-while"
				),
				{}
			);
		expect(seen).toEqual(["x", true, "a", true, "b", true]);
		expect(isWalkingSyntaxTree()).toBe(false);
	});

	it("moves a position along its line", () => {
		const { ParserPosition } = require("../../../lib/javascript/syntax").parser;
		expect(new ParserPosition(2, 3).offset(4)).toEqual(
			new ParserPosition(2, 7)
		);
	});

	it("reads a node as the CSS and HTML paths read theirs", () => {
		const source = fixture(
			"javascript",
			"javascript-source-processor-reads-a-node-as-the-css-and-html-paths-read-theirs"
		);
		/** @type {Record<string, TreeValue | import("../../../lib/fs/fs").JsonValue | undefined>} */
		const read = {};
		/** @type {import("../../../lib/util/SourceProcessor")<typeof import("../../../lib/javascript/language"), string>} */
		const processor = new SourceProcessor(javascriptLanguage);
		processor
			.use({
				[NodeType.Program]: (path) => {
					read.programParent = path.parent;
					read.childTypes = path.children().map((child) => path.type(child));
					read.childCount = path.childCount();
					read.secondChild = path.type(path.child(1));
					read.pastLastChild = path.child(9);
					read.sourceType = path.textOf(Part.sourceType);
				},
				[NodeType.ImportDeclaration]: (path) => {
					read.importSource = path.value(path.field(0, Field.source));
					read.specifiers = path.fieldCount(Field.specifiers);
					read.withoutPart = [
						path.rangeOf(Part.raw),
						path.startOf(Part.raw),
						path.endOf(Part.raw)
					];
				},
				[NodeType.MemberExpression]: (path) => {
					read.member = [
						path.flag(Flag.computed),
						path.flag(Flag.optional),
						path.within(NodeType.ForOfStatement),
						path.within(NodeType.FunctionDeclaration),
						path.type(path.parent === null ? 0 : path.parent)
					];
				},
				[NodeType.FunctionDeclaration]: (path) => {
					read.functionRange = path.range();
					read.functionStart = path.start();
					read.functionEnd = path.end();
					read.functionLoc = path.loc();
					read.functionName = path.name(path.field(0, Field.id));
					read.functionNoName = path.name();
					read.functionNoValue = path.value();
					read.param = path.type(path.fieldNamed(Field.params, "z"));
					read.noParam = path.fieldNamed(Field.params, "w");
					read.between = path.source(path.start(), path.start() + 8);
				},
				[NodeType.Identifier]: (path) => {
					if (path.name() === "z") read.state = path.state;
				}
			})
			.processSync(source, { state: "run" });
		expect(read).toEqual({
			programParent: null,
			childTypes: [
				NodeType.ImportDeclaration,
				NodeType.LabeledStatement,
				NodeType.FunctionDeclaration
			],
			childCount: 3,
			secondChild: NodeType.LabeledStatement,
			pastLastChild: 0,
			sourceType: "module",
			importSource: "y",
			specifiers: 1,
			withoutPart: [null, -1, -1],
			member: [true, true, true, false, NodeType.ChainExpression],
			functionRange: [53, 93],
			functionStart: 53,
			functionEnd: 93,
			functionLoc: [3, 0, 3, 40],
			functionName: "f",
			functionNoName: "",
			functionNoValue: "",
			param: NodeType.Identifier,
			noParam: 0,
			between: "function",
			state: "run"
		});
	});

	it("skips a node's children, stops, and fires every visitor on the next run", () => {
		/** @type {string[]} */
		const names = [];
		const processor = new SourceProcessor(javascriptLanguage).use({
			[NodeType.FunctionDeclaration]: (path) => path.skipChildren(),
			[NodeType.Identifier]: (path) => {
				names.push(path.name());
				if (path.name() === "stop") path.stop();
			}
		});
		processor.processSync(
			fixture(
				"javascript",
				"javascript-source-processor-skips-a-node-s-children-stops-and-fires-every"
			)
		);
		processor.processSync(
			fixture(
				"javascript",
				"javascript-source-processor-skips-a-node-s-children-stops-and-fires-every-2"
			)
		);
		expect(names).toEqual(["c", "stop", "e"]);
	});

	it("reads a script as a script, and refuses a walk inside a walk", () => {
		/** @type {number[]} */
		const types = [];
		const processor = new SourceProcessor(javascriptLanguage).use({
			[NodeType.WithStatement]: (path) => {
				types.push(path.type());
				expect(() =>
					processor.processSync(
						fixture(
							"javascript",
							"javascript-source-processor-reads-a-script-as-a-script-and-refuses-a-walk-inside"
						)
					)
				).toThrow(/a run is in progress/);
			}
		});
		processor.processSync(
			fixture(
				"javascript",
				"javascript-source-processor-reads-a-script-as-a-script-and-refuses-a-walk"
			),
			{ sourceType: "script" }
		);
		expect(types).toEqual([NodeType.WithStatement]);
		expect(() =>
			processor.processSync(
				fixture(
					"javascript",
					"javascript-source-processor-reads-a-script-as-a-script-and-refuses-a-walk"
				)
			)
		).toThrow(SyntaxError);
		expect(() =>
			processor.processSync(
				fixture(
					"javascript",
					"javascript-source-processor-reads-a-script-as-a-script-and-refuses-a-walk-inside"
				)
			)
		).not.toThrow();
	});
});

describe("WebpackParser writing a SyntaxTree", () => {
	const {
		SyntaxTree,
		WebpackParser
	} = require("../../../lib/javascript/syntax-parser");

	/** @type {import("../../../lib/javascript/syntax-parser").ParserOptions} */
	const options = {
		ecmaVersion: "latest",
		sourceType: "module",
		preserveParens: true
	};
	/** @type {import("acorn").Options} */
	const acornOptions = {
		ecmaVersion: "latest",
		sourceType: "module",
		preserveParens: true
	};

	/**
	 * @param {string} source the source
	 * @returns {{ tree: InstanceType<typeof SyntaxTree>, program: number }} the tree and its program
	 */
	const parseIntoTree = (source) => {
		const tree = new SyntaxTree();
		const program = /** @type {number} */ (
			new WebpackParser({ ...options, syntaxTree: tree }, source).parse()
		);
		return { tree, program };
	};

	/**
	 * @template T
	 * @param {T} node a node and everything under it
	 * @returns {import("../../../lib/fs/fs").JsonValue} the same as JSON, a bigint and a regular expression as text
	 */
	const plain = (node) =>
		JSON.parse(
			JSON.stringify(node, (key, value) =>
				typeof value === "bigint"
					? `${value}n`
					: value instanceof RegExp
						? String(value)
						: value
			)
		);

	it.each([
		fixture(
			"javascript",
			"webpack-parser-writing-a-syntax-tree-writes-use-strict-let-a-b-c-1-d-e-f-g-h-i-2"
		),
		fixture(
			"javascript",
			"webpack-parser-writing-a-syntax-tree-writes-class-a-extends-b-static-x-1-get-y"
		),
		fixture(
			"javascript",
			"webpack-parser-writing-a-syntax-tree-writes-for-const-k-v-of-m-label-for-x-in-y"
		),
		fixture(
			"javascript",
			"webpack-parser-writing-a-syntax-tree-writes-x-a-b-c-d-new-e-t-f-u-re-g-10n-as"
		),
		fixture(
			"javascript",
			"webpack-parser-writing-a-syntax-tree-writes-async-function-g-p-1-q-yield-await-r"
		),
		fixture(
			"javascript",
			"webpack-parser-writing-a-syntax-tree-writes-switch-s-case-1-t-default-as-the"
		),
		fixture(
			"javascript",
			"webpack-parser-writing-a-syntax-tree-writes-try-u-catch-v-finally-w-as-the"
		),
		fixture(
			"javascript",
			"webpack-parser-writing-a-syntax-tree-writes-import-a-b-as-c-from-d-export-c"
		),
		fixture(
			"javascript",
			"webpack-parser-writing-a-syntax-tree-writes-export-const-f-g-h-i-import-meta-as"
		),
		fixture(
			"javascript",
			"webpack-parser-writing-a-syntax-tree-writes-j-k-l-m-n-get-o-return-1-p-q-r-as"
		)
	])("writes %s as acorn's objects", (source) => {
		const { tree, program } = parseIntoTree(source);
		expect(plain(tree.estree(program))).toEqual(
			plain(acorn.parse(source, acornOptions))
		);
	});

	it("parses into a tree, read as the last parse", () => {
		const {
			NodeType,
			parseProgram,
			parsedTree,
			toEstreeObject
		} = require("../../../lib/javascript/syntax-parser");
		const source = fixture(
			"javascript",
			"webpack-parser-writing-a-syntax-tree-parses-into-a-tree-unless-asked-for-estree"
		);
		const expected = plain(
			acorn.parse(source, { ecmaVersion: "latest", sourceType: "module" })
		);
		const program = parseProgram(source);
		const tree = /** @type {InstanceType<typeof SyntaxTree>} */ (parsedTree());
		expect(tree.type(program)).toBe(NodeType.Program);
		expect(plain(toEstreeObject(program))).toEqual(expected);
		expect(plain(tree.estree(program))).toEqual(expected);
		expect(toEstreeObject(0)).toBeNull();
	});

	it("builds acorn's objects for the edition a tree was read at", () => {
		const {
			parseProgram,
			toEstreeObject
		} = require("../../../lib/javascript/syntax-parser");
		/** @type {[import("../../../lib/javascript/syntax-parser").EcmaVersion, "script" | "module", string][]} */
		const cases = [
			[
				3,
				"script",
				"webpack-parser-writing-a-syntax-tree-builds-acorn-s-objects-for-the-edition-a-tree-was-read-at"
			],
			[
				5,
				"script",
				"webpack-parser-writing-a-syntax-tree-builds-acorn-s-objects-for-the-edition-a-tree-was-read-at-2"
			],
			[
				6,
				"script",
				"webpack-parser-writing-a-syntax-tree-builds-acorn-s-objects-for-the-edition-a-tree-was-read-at-3"
			],
			[
				8,
				"script",
				"webpack-parser-writing-a-syntax-tree-builds-acorn-s-objects-for-the-edition-a-tree-was-read-at-4"
			],
			[
				10,
				"module",
				"webpack-parser-writing-a-syntax-tree-builds-acorn-s-objects-for-the-edition-a-tree-was-read-at-5"
			],
			[
				2020,
				"module",
				"webpack-parser-writing-a-syntax-tree-builds-acorn-s-objects-for-the-edition-a-tree-was-read-at-6"
			],
			[
				"latest",
				"module",
				"webpack-parser-writing-a-syntax-tree-builds-acorn-s-objects-for-the-edition-a-tree-was-read-at-7"
			]
		];
		for (const [ecmaVersion, sourceType, name] of cases) {
			const source = fixture("javascript", name);
			const program = parseProgram(source, 0, { ecmaVersion, sourceType });
			/** @type {JsonValue} */
			const written = JSON.parse(JSON.stringify(toEstreeObject(program)));
			expect(written).toEqual(
				JSON.parse(
					JSON.stringify(acorn.parse(source, { ecmaVersion, sourceType }))
				)
			);
		}
	});

	it("builds acorn's ranges, locations and an earlier edition's objects when asked", () => {
		const {
			parseProgram,
			toEstreeObject
		} = require("../../../lib/javascript/syntax-parser");
		const source = fixture(
			"javascript",
			"parser-to-estree-object-reads-each-option-as-acorn-builds-a-module"
		);
		/** @type {[import("../../../lib/javascript/syntax-parser").EstreeObjectOptions, import("acorn").Options][]} */
		const cases = [
			[{ ranges: true }, { ecmaVersion: "latest", ranges: true }],
			[{ locations: true }, { ecmaVersion: "latest", locations: true }],
			[
				{ locations: true, ranges: true, sourceFile: "a.js" },
				{
					ecmaVersion: "latest",
					locations: true,
					ranges: true,
					sourceFile: "a.js"
				}
			],
			[{ ecmaVersion: "latest" }, { ecmaVersion: "latest" }],
			[{ ecmaVersion: 2019 }, { ecmaVersion: 2019 }],
			[
				{ ecmaVersion: 5, ranges: true },
				{ ecmaVersion: 5, ranges: true }
			]
		];
		// an edition before the source's syntax reads one that has none of it
		const older = fixture(
			"javascript",
			"parser-to-estree-object-reads-each-option-as-acorn-builds-an-older-edition"
		);
		for (const [ours, theirs] of cases) {
			const text =
				ours.ecmaVersion === undefined || ours.ecmaVersion === "latest"
					? source
					: older;
			const sourceType = text === source ? "module" : "script";
			const program = parseProgram(text, 0, { sourceType });
			const object = toEstreeObject(program, ours);
			// the same object for the same options
			expect(toEstreeObject(program, { ...ours })).toBe(object);
			expect(JSON.stringify(object)).toBe(
				JSON.stringify(acorn.parse(text, { ...theirs, sourceType }))
			);
		}
		const program = parseProgram(source, 0, { sourceType: "module" });
		expect(toEstreeObject(program, { ranges: true })).not.toBe(
			toEstreeObject(program)
		);
		// read after the next parse, a made object reads its own copy
		const statement = /** @type {import("estree").Program} */ (
			toEstreeObject(program, { locations: true })
		);
		parseProgram(
			fixture(
				"javascript",
				"webpack-parser-acorn-override-fast-path-gates-fills-in-the-options-a-caller-left"
			),
			0,
			{}
		);
		expect(
			/** @type {import("estree").VariableDeclaration} */ (statement.body[1])
				.declarations[0].id
		).toMatchObject({
			type: "Identifier",
			name: "c",
			loc: { start: { line: 2 } }
		});
	});

	it("builds the same objects whether the program or a part of it is asked for first", () => {
		const { Field } = require("../../../lib/javascript/syntax-parser");
		const source = fixture(
			"javascript",
			"webpack-parser-writing-a-syntax-tree-builds-the-same-objects-whether-the-program"
		);
		const whole = parseIntoTree(source);
		const program = /** @type {import("estree").Program} */ (
			whole.tree.estree(whole.program)
		);
		const statement = whole.tree.field(1, Field.body, whole.program);
		expect(whole.tree.estree(statement)).toBe(program.body[1]);
		const expected = plain(acorn.parse(source, acornOptions));
		expect(plain(program)).toEqual(expected);
		const partFirst = parseIntoTree(source);
		const part = partFirst.tree.estree(
			partFirst.tree.field(1, Field.body, partFirst.program)
		);
		const rest = /** @type {import("estree").Program} */ (
			partFirst.tree.estree(partFirst.program)
		);
		expect(rest.body[1]).toBe(part);
		expect(plain(rest)).toEqual(expected);
	});

	it.each([
		fixture(
			"javascript",
			"webpack-parser-writing-a-syntax-tree-writes-every-child-before-its-parent"
		),
		fixture(
			"javascript",
			"webpack-parser-writing-a-syntax-tree-writes-every-child-before-its-parent-2"
		)
	])("writes every child of %s before its parent", (source) => {
		const { Field } = require("../../../lib/javascript/syntax-parser");
		const { tree } = parseIntoTree(source);
		/** @type {string[]} */
		const later = [];
		for (let node = 1; node <= tree._nodeCount; node++) {
			for (const field of Object.values(Field)) {
				for (let i = 0, n = tree.fieldCount(field, node); i < n; i++) {
					const child = tree.field(i, field, node);
					if (child >= node) later.push(`${node} -> ${child}`);
				}
			}
		}
		expect(later).toEqual([]);
	});

	it("writes a node acorn shares between two fields once per field", () => {
		const { Field } = require("../../../lib/javascript/syntax-parser");
		const { tree } = parseIntoTree(
			fixture(
				"javascript",
				"webpack-parser-writing-a-syntax-tree-writes-a-node-acorn-shares-between-two"
			)
		);
		/** @type {Map<number, number>} */
		const parents = new Map();
		/** @type {string[]} */
		const shared = [];
		for (let node = 1; node <= tree._nodeCount; node++) {
			for (const field of Object.values(Field)) {
				for (let i = 0, n = tree.fieldCount(field, node); i < n; i++) {
					const child = tree.field(i, field, node);
					if (child === 0) continue;
					if (parents.has(child)) shared.push(`${child} in ${node}`);
					parents.set(child, node);
				}
			}
		}
		expect(shared).toEqual([]);
	});

	it("writes an import or export a loop runs, where they are allowed everywhere", () => {
		for (const source of [
			fixture(
				"javascript",
				"webpack-parser-writing-a-syntax-tree-writes-an-import-or-export-a-loop-runs"
			),
			fixture(
				"javascript",
				"webpack-parser-writing-a-syntax-tree-writes-an-import-or-export-a-loop-runs-2"
			),
			fixture(
				"javascript",
				"webpack-parser-writing-a-syntax-tree-writes-an-import-or-export-a-loop-runs-3"
			)
		]) {
			const everywhere = { ...options, allowImportExportEverywhere: true };
			const tree = new SyntaxTree();
			const program = /** @type {number} */ (
				new WebpackParser({ ...everywhere, syntaxTree: tree }, source).parse()
			);
			expect(plain(tree.estree(program))).toEqual(
				plain(
					acorn.parse(source, {
						...acornOptions,
						allowImportExportEverywhere: true
					})
				)
			);
		}
	});

	it.each([
		fixture(
			"javascript",
			"webpack-parser-writing-a-syntax-tree-refuses-a-b-as-it-does-otherwise"
		),
		fixture(
			"javascript",
			"parser-parses-like-acorn-for-every-program-as-script-latest-501"
		),
		fixture(
			"javascript",
			"parser-parses-like-acorn-for-every-program-as-script-latest-502"
		),
		fixture(
			"javascript",
			"parser-parses-like-acorn-for-every-program-as-script-latest-503"
		),
		fixture(
			"javascript",
			"parser-parses-like-acorn-for-every-program-as-script-latest-512"
		),
		fixture(
			"javascript",
			"webpack-parser-writing-a-syntax-tree-refuses-f-b-as-it-does-otherwise"
		),
		fixture(
			"javascript",
			"webpack-parser-writing-a-syntax-tree-refuses-a-a-1-as-it-does-otherwise"
		),
		fixture(
			"javascript",
			"parser-parses-like-acorn-for-every-program-as-script-latest-530"
		),
		fixture(
			"javascript",
			"webpack-parser-writing-a-syntax-tree-refuses-a-b-c-1-as-it-does-otherwise"
		),
		fixture(
			"javascript",
			"webpack-parser-writing-a-syntax-tree-refuses-for-a-b-of-c-as-it-does-otherwise"
		),
		fixture(
			"javascript",
			"webpack-parser-writing-a-syntax-tree-refuses-for-using-a-b-in-c-as-it-does"
		)
	])("refuses %s as acorn does", (source) => {
		/** @type {string | undefined} */
		let message;
		try {
			acorn.parse(source, acornOptions);
		} catch (err) {
			message = /** @type {Error} */ (err).message;
		}
		expect(message).toBeDefined();
		expect(() => parseIntoTree(source)).toThrow(
			/** @type {string} */ (message)
		);
	});
});

describe("parseProgram", () => {
	const {
		A,
		NodeType,
		parseProgram,
		toEstreeObject
	} = require("../../../lib/javascript/syntax-parser");
	const SourceProcessor = require("../../../lib/util/SourceProcessor");
	const javascriptLanguage = require("../../../lib/javascript/language");

	it("returns the program's node, read through A until the next parse", () => {
		const program = /** @type {number} */ (
			parseProgram(
				fixture(
					"javascript",
					"parse-program-returns-the-program-s-node-read-through-a-until-the-next-parse"
				)
			)
		);
		expect(A.type(program)).toBe(NodeType.Program);
		expect(A.children(program).map((node) => A.type(node))).toEqual([
			NodeType.VariableDeclaration,
			NodeType.ExpressionStatement
		]);
		const call = A.child(0, A.child(1, program));
		expect(A.source(call)).toBe("f(a)");
		expect(A.loc(call)).toEqual([1, 11, 1, 15]);
		parseProgram(
			fixture(
				"javascript",
				"parse-program-returns-the-program-s-node-read-through-a-until-the-next-parse-2"
			)
		);
		expect(A.source(A.child(0, program))).toBe("g()");
	});

	it("reads a build's options: ESTree, comments, auto, a top-level return", () => {
		/** @type {import("../../../lib/javascript/syntax-parser").CollectedComment[]} */
		const comments = [];
		const program = /** @type {import("estree").Program} */ (
			toEstreeObject(
				parseProgram(
					fixture(
						"javascript",
						"parse-program-reads-a-build-s-options-estree-comments-auto-a-top-level-return"
					),
					0,
					{
						comments
					}
				)
			)
		);
		expect(program.type).toBe("Program");
		expect(program.body[0].type).toBe("ImportDeclaration");
		expect(comments.map((comment) => comment.value)).toEqual([" a "]);
		const auto = /** @type {import("estree").Program} */ (
			toEstreeObject(
				parseProgram(
					fixture(
						"javascript",
						"parse-program-reads-a-build-s-options-estree-comments-auto-a-top-level-return-2"
					),
					0,
					{
						sourceType: "auto"
					}
				)
			)
		);
		expect(auto.sourceType).toBe("script");
		expect(() =>
			parseProgram(
				fixture(
					"javascript",
					"parser-parses-like-acorn-for-every-program-as-script-latest-111"
				),
				0,
				{ sourceType: "script" }
			)
		).toThrow("'return' outside of function");
		expect(
			/** @type {import("estree").Program} */ (
				toEstreeObject(
					parseProgram(
						fixture(
							"javascript",
							"parser-parses-like-acorn-for-every-program-as-script-latest-111"
						),
						0,
						{
							sourceType: "script",
							allowReturnOutsideFunction: true
						}
					)
				)
			).body[0].type
		).toBe("ReturnStatement");
		expect(() =>
			parseProgram(
				fixture(
					"javascript",
					"parse-program-reads-a-build-s-options-estree-comments-auto-a-top-level-return-3"
				),
				0,
				{ importPhases: false }
			)
		).toThrow(SyntaxError);
		expect(
			typeof parseProgram(
				fixture(
					"javascript",
					"parse-program-reads-a-build-s-options-estree-comments-auto-a-top-level-return-3"
				)
			)
		).toBe("number");
	});

	it("reads every grammar option into the tree as acorn reads it", () => {
		/** @typedef {Pick<import("acorn").Options, "strict" | "allowReserved" | "allowHashBang" | "allowImportExportEverywhere" | "allowAwaitOutsideFunction" | "allowSuperOutsideMethod" | "checkPrivateFields">} GrammarOptions */
		/** @type {[string, "script" | "module", GrammarOptions, GrammarOptions][]} */
		const cases = [
			[
				fixture("javascript", "parse-program-reads-a-script-where-asked"),
				"script",
				{ strict: true },
				{ strict: false }
			],
			[
				fixture(
					"javascript",
					"parse-program-reads-every-grammar-option-into-the-tree-as-acorn-reads-it"
				),
				"script",
				{ allowReserved: "never" },
				{ allowReserved: true }
			],
			[
				fixture(
					"javascript",
					"parse-program-reads-every-grammar-option-into-the-tree-as-acorn-reads-it-2"
				),
				"script",
				{ allowReserved: false },
				{ allowReserved: true }
			],
			[
				fixture(
					"javascript",
					"parse-program-reads-a-source-as-event-handler-x-n1"
				),
				"script",
				{ allowHashBang: false },
				{ allowHashBang: true }
			],
			[
				fixture(
					"javascript",
					"parse-program-reads-every-grammar-option-into-the-tree-as-acorn-reads-it-3"
				),
				"module",
				{ allowImportExportEverywhere: true },
				{ allowImportExportEverywhere: false }
			],
			[
				fixture(
					"javascript",
					"acorn-corpus-the-parser-a-build-runs-builds-acorn-s-tree-as-acorn-s-own-suite-17"
				),
				"script",
				{ allowAwaitOutsideFunction: true },
				{ allowAwaitOutsideFunction: false }
			],
			[
				fixture(
					"javascript",
					"parse-program-reads-every-grammar-option-into-the-tree-as-acorn-reads-it-4"
				),
				"script",
				{ allowSuperOutsideMethod: true },
				{ allowSuperOutsideMethod: false }
			],
			[
				fixture(
					"javascript",
					"parse-program-reads-every-grammar-option-into-the-tree-as-acorn-reads-it-5"
				),
				"script",
				{ checkPrivateFields: false },
				{ checkPrivateFields: true }
			]
		];
		/**
		 * @template T
		 * @param {() => T} parse the parse
		 * @returns {string} its outcome: `ok`, or the error it throws
		 */
		const outcome = (parse) => {
			try {
				parse();
				return "ok";
			} catch (error) {
				return /** @type {Error} */ (error).message;
			}
		};
		for (const [code, sourceType, on, off] of cases) {
			const results = [on, off].map((options) => [
				outcome(() => parseProgram(code, 0, { sourceType, ...options })),
				outcome(() =>
					acorn.parse(code, { ...options, ecmaVersion: "latest", sourceType })
				)
			]);
			// each case is one the option decides, and the tree reads it as acorn
			expect([code, results[0][1] === results[1][1]]).toEqual([code, false]);
			expect([code, results[0][0], results[1][0]]).toEqual([
				code,
				results[0][1],
				results[1][1]
			]);
		}
		const tree = parseProgram(
			fixture(
				"javascript",
				"parse-program-reads-every-grammar-option-into-the-tree-as-acorn-reads-it-6"
			),
			0,
			{
				sourceType: "script",
				preserveParens: true
			}
		);
		expect(
			A.type(A.field(0, Field.expression, A.field(0, Field.body, tree)))
		).toBe(NodeType.ParenthesizedExpression);
	});

	it("reports tokens and the parse's events into the tree as acorn does", () => {
		const code = fixture(
			"javascript",
			"parse-program-reports-tokens-and-the-parse-s-events-into-the-tree-as-acorn-does"
		);
		/** @type {[string, number, number][]} */
		const tokens = [];
		/** @type {(string | number)[][]} */
		const events = [];
		let read = 0;
		/** @type {import("acorn").Options} */
		const callbacks = {
			ecmaVersion: "latest",
			onToken: (token) =>
				tokens.push([token.type.label, token.start, token.end]),
			onComment: (block, text, start) => events.push(["comment", text, start]),
			onInsertedSemicolon: (end) => events.push(["semicolon", end]),
			onTrailingComma: (end) => events.push(["comma", end])
		};
		parseProgram(code, 0, {
			.../** @type {import("../../../lib/javascript/syntax-parser").JavascriptParseOptions} */ (
				callbacks
			),
			sourceType: "script",
			onTokenRead: () => read++
		});
		const tree = [tokens.splice(0), events.splice(0)];
		acorn.parse(code, { ...callbacks, sourceType: "script" });
		expect(tokens.length).toBeGreaterThan(0);
		expect(tree).toEqual([tokens, events]);
		expect(read).toBe(tokens.length);
	});

	it("collects comments and reports them to `onComment` in one parse", () => {
		/** @type {import("../../../lib/javascript/syntax-parser").CollectedComment[]} */
		const comments = [];
		/** @type {[boolean, string, number, number][]} */
		const reported = [];
		parseProgram(
			fixture(
				"javascript",
				"parse-program-collects-comments-and-reports-them-to-on-comment-in-one-parse"
			),
			0,
			{
				sourceType: "script",
				comments,
				onComment: (block, text, start, end) =>
					reported.push([block, text, start, end])
			}
		);
		expect(comments.map((comment) => comment.value)).toEqual([
			"x",
			" a ",
			" c"
		]);
		expect(reported).toEqual([
			[false, "x", 0, 3],
			[true, " a ", 4, 11],
			[false, " c", 15, 19]
		]);
	});

	it("refuses a parse a visitor starts", () => {
		expect(() =>
			new SourceProcessor(javascriptLanguage)
				.use([NodeType.Identifier], () => {
					parseProgram(
						fixture(
							"javascript",
							"parse-program-refuses-an-estree-parse-a-visitor-starts-as-a-tree-parse"
						)
					);
				})
				.processSync(
					fixture(
						"javascript",
						"parse-program-lets-the-last-tree-go-once-an-estree-parse-starts"
					),
					{ sourceType: "script" }
				)
		).toThrow("a visitor cannot start another JavaScript parse");
	});

	it("refuses a tree a visitor hands `A` to read", () => {
		const {
			SyntaxTree,
			readParsedTree
		} = require("../../../lib/javascript/syntax-parser");
		expect(() =>
			new SourceProcessor(javascriptLanguage)
				.use([NodeType.Identifier], () => {
					readParsedTree(new SyntaxTree(), "");
				})
				.processSync(
					fixture(
						"javascript",
						"parse-program-lets-the-last-tree-go-once-an-estree-parse-starts"
					),
					{ sourceType: "script" }
				)
		).toThrow("a visitor cannot swap the tree it walks");
	});

	it("reads `await` as a name once `auto` turns into a script", () => {
		for (const code of [
			fixture(
				"javascript",
				"parse-program-reads-await-as-a-name-once-auto-turns-into-a-script"
			),
			fixture(
				"javascript",
				"parse-program-reads-await-as-a-name-once-auto-turns-into-a-script-2"
			)
		]) {
			expect(parseProgram(code, 0, { sourceType: "auto" })).toEqual(
				expect.any(Number)
			);
		}
	});

	it("throws the first error without a callback, as acorn does", () => {
		expect(() =>
			parseProgram(
				fixture("javascript", "parse-program-reads-past-let-a-let-a")
			)
		).toThrow("Identifier 'a' has already been declared (1:11)");
		expect(() =>
			parseProgram(
				fixture("javascript", "parse-program-stops-at-a-returning-nothing")
			)
		).toThrow(SyntaxError);
		expect(
			parseProgram(
				fixture("javascript", "parse-program-stops-at-a-returning-nothing"),
				0,
				{ parseError: () => {} }
			)
		).toBeUndefined();
	});

	it("rethrows a syntax error the callback throws", () => {
		expect(() =>
			parseProgram(
				fixture("javascript", "parse-program-reads-past-let-a-let-a"),
				0,
				{
					parseError: () => {
						throw new SyntaxError("callback");
					}
				}
			)
		).toThrow("callback");
	});

	it("refuses a parse started from its own callback", () => {
		/** @type {string[]} */
		const codes = [];
		expect(() =>
			parseProgram(
				fixture("javascript", "parse-program-reads-past-let-a-let-a"),
				0,
				{
					parseError: (input, code) => {
						codes.push(code);
						parseProgram(
							fixture(
								"javascript",
								"webpack-parser-automatic-semicolon-insertion-should-keep-splitting-statements-at-3"
							)
						);
					}
				}
			)
		).toThrow("parseProgram() is running");
		expect(codes).toEqual(["var-redeclaration"]);
	});

	it("rethrows what is not a syntax error", () => {
		expect(() =>
			parseProgram(
				fixture(
					"javascript",
					"parse-program-lets-the-last-tree-go-once-an-estree-parse-starts"
				),
				0,
				{
					parseError: () => {
						throw new TypeError("callback");
					},
					sourceType: "script"
				}
			)
		).not.toThrow();
		expect(() =>
			parseProgram(
				fixture("javascript", "parse-program-reads-past-let-a-let-a"),
				0,
				{
					parseError: () => {
						throw new TypeError("callback");
					}
				}
			)
		).toThrow(TypeError);
	});

	it("leaves the parsed tree to a SourceProcessor run, and refuses one inside it", () => {
		parseProgram(
			fixture(
				"javascript",
				"webpack-parser-automatic-semicolon-insertion-should-keep-splitting-statements-at-3"
			)
		);
		/** @type {number[]} */
		const seen = [];
		new SourceProcessor(javascriptLanguage)
			.use({
				[NodeType.Identifier]: (path) => {
					seen.push(path.start());
					expect(() =>
						parseProgram(
							fixture(
								"javascript",
								"parser-static-entry-points-normalizes-options-like-acorn"
							)
						)
					).toThrow(/a run is in progress/);
				}
			})
			.processSync(
				fixture(
					"javascript",
					"parse-program-leaves-the-parsed-tree-to-a-source-processor-run-and-refuses-one"
				)
			);
		expect(seen).toEqual([0, 4]);
		const program = /** @type {number} */ (
			parseProgram(
				fixture(
					"javascript",
					"parse-program-leaves-the-parsed-tree-to-a-source-processor-run-and-refuses-one-2"
				)
			)
		);
		expect(A.source(program)).toBe("z");
	});

	describe("paths only the tree's own syntax reaches", () => {
		it("reads whitespace and a comment after an HTML-style comment", () => {
			/** @type {import("../../../lib/javascript/syntax-parser").CollectedComment[]} */
			const comments = [];
			const program = /** @type {import("estree").Program} */ (
				toEstreeObject(
					parseProgram(
						fixture(
							"javascript",
							"parser-paths-only-the-tree-s-own-syntax-reaches-reads-whitespace-and-a-comment-after-an-html-style-comment"
						),
						0,
						{
							sourceType: "script",
							comments
						}
					)
				)
			);
			expect(comments.map((comment) => [comment.type, comment.value])).toEqual([
				["Line", " x"],
				["Block", " c "]
			]);
			expect(program.body).toHaveLength(1);
		});

		it("reports each parenthesized binding an arrow's parameters hold", () => {
			/** @type {[string, number, string][]} */
			const errors = [];
			parseProgram(
				fixture(
					"javascript",
					"parser-paths-only-the-tree-s-own-syntax-reaches-reports-each-parenthesized-binding-an-arrow-s-parameters-hold"
				),
				0,
				{
					preserveParens: true,
					parseError: (input, code, start, end, severity) => {
						errors.push([code, start, severity]);
					}
				}
			);
			expect(errors).toEqual([
				["invalid-parenthesized-assignment", 2, "warning"],
				["invalid-parenthesized-assignment", 7, "warning"]
			]);
		});

		it("refuses a rest parameter binding a pattern in ES2015 only", () => {
			expect(() =>
				parseProgram(
					fixture(
						"javascript",
						"parser-paths-only-the-tree-s-own-syntax-reaches-refuses-a-rest-parameter-binding-a-pattern-in-es2015-only"
					),
					0,
					{ ecmaVersion: 6 }
				)
			).toThrow("Unexpected token (1:4)");
			expect(() =>
				parseProgram(
					fixture(
						"javascript",
						"parser-paths-only-the-tree-s-own-syntax-reaches-refuses-a-rest-parameter-binding-a-pattern-in-es2015-only"
					),
					0,
					{ ecmaVersion: 7 }
				)
			).not.toThrow();
		});

		it("logs the scope of a block holding an import", () => {
			const { ScopeLog } = require("../../../lib/javascript/syntax-parser");
			const scopes = new ScopeLog();
			parseProgram(
				fixture(
					"javascript",
					"parser-paths-only-the-tree-s-own-syntax-reaches-logs-the-scope-of-a-block-holding-an-import"
				),
				0,
				{
					allowImportExportEverywhere: true,
					scopes
				}
			);
			expect(scopes.scopeCount).toBe(1);
			parseProgram(
				fixture(
					"javascript",
					"scope-analyzer-scopes-a-block-only-when-it-declares-something-scopes-a-block"
				),
				0,
				{ scopes }
			);
			expect(scopes.scopeCount).toBe(0);
		});

		it("grows a new tree's columns from a node with no field", () => {
			// a tree past its reuse capacity is let go: the next parse starts empty
			parseProgram(
				fixture(
					"javascript",
					"parser-paths-only-the-tree-s-own-syntax-reaches-grows-a-new-tree-s-columns-from-a-node-with-no-field"
				)
			);
			const program = /** @type {number} */ (
				parseProgram(
					fixture(
						"javascript",
						"parser-paths-only-the-tree-s-own-syntax-reaches-grows-a-new-tree-s-columns-from-a-node-with-no-field-2"
					)
				)
			);
			expect(A.type(A.child(0, A.child(0, program)))).toBe(
				NodeType.ThisExpression
			);
		});
	});
});

describe("hasOctalEscape", () => {
	const { hasOctalEscape } = require("../../../lib/javascript/syntax-parser");

	it.each([
		["'\\1'", true],
		["'\\01'", true],
		["'a\\7b'", true],
		["'\\0'", false],
		["'\\0a'", false],
		["'\\\\1'", false],
		["'\\n\\x41'", false],
		["'plain'", false]
	])("reads %s as holding a legacy octal escape: %s", (raw, expected) => {
		expect(hasOctalEscape(raw)).toBe(expected);
	});
});

describe("validateRegExpLiteral", () => {
	const { validateRegExpLiteral } = require("../../../lib/javascript/regexp");

	it.each(
		/** @type {[string, string, import("../../../lib/javascript/syntax-parser").EcmaVersion, string | undefined][]} */ ([
			["a+", "g", 2018, undefined],
			["(?<a>x)\\k<a>", "", 2018, undefined],
			["(?<a>x)", "", 2017, "Invalid group"],
			["a", "gg", 2018, "Duplicate regular expression flag"],
			["[a-z]", "v", 2018, "Invalid regular expression flag"],
			["\\p{L}", "u", 2018, undefined],
			["(", "", "latest", "Unterminated group"],
			["[", "g", 2018, "Unterminated regular expression"],
			["a\\", "", 2018, "Unterminated regular expression"],
			["a/b", "", 2018, "Unterminated regular expression"],
			["[/]", "", 2018, undefined],
			[
				fixture(
					"javascript",
					"webpack-parser-automatic-semicolon-insertion-should-keep-splitting-statements-at"
				),
				"",
				2018,
				"Unterminated regular expression"
			]
		])
	)("holds /%s/%s at %s to the spec", (pattern, flags, ecmaVersion, error) => {
		const validate = () => validateRegExpLiteral(pattern, flags, ecmaVersion);
		if (error === undefined) expect(validate).not.toThrow();
		else expect(validate).toThrow(error);
	});
});

describe("fromEstreeObject", () => {
	const { A, fromEstreeObject, toEstreeObject } =
		require("../../../lib/javascript/syntax").parser;

	/**
	 * @param {import("estree").Expression} expression the expression a statement holds
	 * @param {string} input the source its offsets point into
	 * @returns {import("estree").Program} a script of that one statement
	 */
	const programOf = (expression, input) => {
		const statement = {
			type: /** @type {const} */ ("ExpressionStatement"),
			start: 0,
			end: input.length,
			expression
		};
		const program = {
			type: /** @type {const} */ ("Program"),
			sourceType: /** @type {const} */ ("script"),
			start: 0,
			end: input.length,
			body: [statement]
		};
		return program;
	};

	/**
	 * @param {import("estree").Program} program the program to write into a tree
	 * @param {string} input the source its offsets point into
	 * @returns {import("estree").Literal} the literal the tree builds back
	 */
	const literalBack = (program, input) =>
		/** @type {import("estree").Literal} */ (
			/** @type {import("estree").ExpressionStatement} */ (
				/** @type {import("estree").Program} */ (
					toEstreeObject(fromEstreeObject(program, input))
				).body[0]
			).expression
		);

	it.each([
		[
			"the input",
			{ type: "Literal", value: "ab", start: 0, end: 4 },
			'"ab";',
			'"ab"'
		],
		[
			"a string",
			{ type: "Literal", value: "ab", start: 0, end: 0 },
			"",
			'"ab"'
		],
		["a number", { type: "Literal", value: 3, start: 0, end: 0 }, "", "3"],
		[
			"a pattern",
			{
				type: "Literal",
				value: null,
				regex: { pattern: "a", flags: "g" },
				start: 0,
				end: 0
			},
			"",
			"/a/g"
		],
		[
			"a bigint",
			{ type: "Literal", value: BigInt(5), bigint: "5", start: 0, end: 0 },
			"",
			"5n"
		]
	])("reads a literal's missing `raw` off %s", (_name, literal, input, raw) => {
		const program = programOf(
			/** @type {import("estree").Expression} */ (literal),
			input
		);
		expect(literalBack(program, input).raw).toBe(raw);
	});

	it("takes an offset `start` and `end` leave off from `range`", () => {
		const program = /** @type {import("estree").Program} */ ({
			type: "Program",
			sourceType: "script",
			start: 0,
			range: [0, 2],
			body: []
		});
		expect(A.range(fromEstreeObject(program, "  "))).toEqual([0, 2]);
	});

	it("takes both offsets from `range` alone, and 0 without either", () => {
		const program = /** @type {import("estree").Program} */ ({
			type: "Program",
			sourceType: "script",
			range: [0, 4],
			body: [
				{
					type: "ExpressionStatement",
					range: [1, 3],
					expression: { type: "Identifier", name: "a" }
				}
			]
		});
		const node = fromEstreeObject(program, " a; ");
		expect(A.range(node)).toEqual([0, 4]);
		const statement = A.field(0, Field.body, node);
		expect(A.range(statement)).toEqual([1, 3]);
		expect(A.range(A.field(0, Field.expression, statement))).toEqual([0, 0]);
	});

	describe("from the objects toEstreeObject built", () => {
		const { parseProgram } = require("../../../lib/javascript/syntax").parser;
		// a program and a function long enough for their objects to read lazily
		const input = fixture(
			"javascript",
			"parser-from-the-objects-to-estree-object-built-a-program-and-a-function-read-lazily"
		);

		/**
		 * @param {AstValue} value an ESTree object or one of its fields
		 * @returns {AstValue} a copy in plain objects and arrays
		 */
		const plain = (value) => {
			if (value === null || typeof value !== "object") return value;
			if (value instanceof RegExp) return value;
			if (Array.isArray(value)) return value.map(plain);
			const node = /** @type {AstNode} */ (value);
			/** @type {AstNode} */
			const copy = {};
			for (const key in node) copy[key] = plain(node[key]);
			return copy;
		};

		/**
		 * @param {number} node a node of the tree `A` reads
		 * @returns {string} its objects as JSON
		 */
		const json = (node) =>
			JSON.stringify(toEstreeObject(node, { ranges: true }), (_key, value) =>
				typeof value === "bigint" ? `${value}n` : value
			);

		/**
		 * @param {WrittenNode} program the program's object
		 * @returns {WrittenNode} the function declaration it exports
		 */
		const functionOf = (program) =>
			/** @type {WrittenNode} */ (
				/** @type {WrittenNode[]} */ (program.body)[1].declaration
			);

		it.each([
			["nothing read", () => {}],
			[
				"the function read",
				(/** @type {WrittenNode} */ program) => functionOf(program)
			],
			[
				"a field holding a node assigned",
				(/** @type {WrittenNode} */ program) => {
					const fn = functionOf(program);
					fn.body = { ...asWritten(plain(fn.body)), body: [] };
				}
			],
			[
				"a field nothing read assigned",
				(/** @type {WrittenNode} */ program) => {
					functionOf(program).params = [];
				}
			],
			[
				"a flag changed",
				(/** @type {WrittenNode} */ program) => {
					functionOf(program).async = true;
				}
			],
			[
				"an offset changed",
				(/** @type {WrittenNode} */ program) => {
					const fn = functionOf(program);
					fn.start = /** @type {number} */ (fn.start) + 1;
				}
			],
			[
				"a value changed",
				(/** @type {WrittenNode} */ program) => {
					program.sourceType = "script";
				}
			],
			[
				"a list read and grown",
				(/** @type {WrittenNode} */ program) => {
					/** @type {WrittenNode[]} */ (functionOf(program).params).push({
						type: "Identifier",
						start: 0,
						end: 1,
						name: "q"
					});
				}
			],
			[
				"a deep child changed",
				(/** @type {WrittenNode} */ program) => {
					const body = /** @type {WrittenNode[]} */ (
						/** @type {WrittenNode} */ (functionOf(program).body).body
					);
					body[body.length - 1].type = "EmptyStatement";
				}
			],
			[
				"a field nothing read deleted",
				(/** @type {WrittenNode} */ program) => {
					delete functionOf(program).body;
				}
			],
			[
				"a field nothing read redefined",
				(/** @type {WrittenNode} */ program) => {
					Object.defineProperty(functionOf(program), "params", {
						value: [],
						writable: true,
						enumerable: true,
						configurable: true
					});
				}
			]
		])("should write the tree its objects hold with %s", (_name, edit) => {
			for (const options of [undefined, { ranges: true, locations: true }]) {
				const edited = () => {
					const program = /** @type {import("estree").Program} */ (
						toEstreeObject(
							/** @type {number} */ (
								parseProgram(input, 0, { sourceType: "module" })
							),
							options
						)
					);
					edit(asWritten(program));
					return program;
				};
				// written before anything else reads it, as `plain` reads every field
				const program = edited();
				const written = json(fromEstreeObject(program, input));
				const expected = json(
					fromEstreeObject(
						/** @type {import("estree").Program} */ (plain(edited())),
						input
					)
				);
				expect(written).toBe(expected);
				// and again once the tree they were read from was let go
				parseProgram(
					fixture(
						"javascript",
						"parser-from-the-objects-to-estree-object-built-should-write-the-tree-its-objects-hold-once-it-was-let-go"
					),
					0,
					{}
				);
				expect(json(fromEstreeObject(program, input))).toBe(expected);
			}
		});

		it.each([
			["nothing done", () => {}, true],
			[
				"its body read",
				(/** @type {WrittenNode} */ program) => program.body,
				false
			],
			[
				"its body assigned",
				(/** @type {WrittenNode} */ program) => {
					program.body = [];
				},
				false
			],
			[
				"its body deleted",
				(/** @type {WrittenNode} */ program) => {
					delete program.body;
				},
				false
			],
			[
				"its body redefined",
				(/** @type {WrittenNode} */ program) => {
					Object.defineProperty(program, "body", {
						get: () => [],
						enumerable: true,
						configurable: true
					});
				},
				false
			],
			[
				"a value changed",
				(/** @type {WrittenNode} */ program) => {
					program.sourceType = "script";
				},
				false
			]
		])(
			"should keep the parsed tree for a program with %s only where nothing changed",
			(_name, edit, kept) => {
				for (const options of [undefined, { ranges: true, locations: true }]) {
					const reference = /** @type {import("estree").Program} */ (
						toEstreeObject(
							/** @type {number} */ (
								parseProgram(input, 0, { sourceType: "module" })
							),
							options
						)
					);
					edit(asWritten(reference));
					const expected = json(
						fromEstreeObject(
							/** @type {import("estree").Program} */ (plain(reference)),
							input
						)
					);
					const program = /** @type {number} */ (
						parseProgram(input, 0, { sourceType: "module" })
					);
					const tree = A._tree;
					const object = /** @type {import("estree").Program} */ (
						toEstreeObject(program, options)
					);
					edit(asWritten(object));
					const node = fromEstreeObject(object, input);
					expect(A._tree === tree).toBe(kept);
					expect(json(node)).toBe(expected);
				}
			}
		);

		it("should keep the legacy `assert` and every node of an unread program", () => {
			const program = /** @type {number} */ (
				parseProgram(input, 0, { sourceType: "module" })
			);
			const expected = json(program);
			const node = fromEstreeObject(
				/** @type {import("estree").Program} */ (toEstreeObject(program)),
				input
			);
			expect(A._tree.legacyAssert(A.field(0, Field.body, node))).toBe(true);
			expect(json(node)).toBe(expected);
		});

		it("should write the fields an older edition's objects leave out", () => {
			const source = fixture(
				"javascript",
				"parser-from-the-objects-to-estree-object-built-should-write-the-fields-an-older-edition-s-objects-leave-out"
			);
			const program = /** @type {number} */ (
				parseProgram(source, 0, { sourceType: "script" })
			);
			const objects = toEstreeObject(program, { ecmaVersion: 2015 });
			const node = fromEstreeObject(
				/** @type {import("estree").Program} */ (objects),
				source
			);
			expect(json(node)).toBe(
				json(
					fromEstreeObject(
						/** @type {import("estree").Program} */ (plain(objects)),
						source
					)
				)
			);
		});
	});

	it("hands its tree back on the next parse", () => {
		const { SyntaxTree } = require("../../../lib/javascript/syntax-parser");
		const { parseProgram } = require("../../../lib/javascript/syntax").parser;
		const program = /** @type {import("estree").Program} */ ({
			type: "Program",
			sourceType: "script",
			start: 0,
			end: 0,
			body: []
		});
		fromEstreeObject(program, "");
		const release = jest.spyOn(SyntaxTree.prototype, "release");
		try {
			parseProgram(
				fixture(
					"javascript",
					"parse-program-refuses-an-estree-parse-a-visitor-starts-as-a-tree-parse"
				),
				0,
				{}
			);
			expect(release).toHaveBeenCalledTimes(1);
		} finally {
			release.mockRestore();
		}
	});
});

describe("parseProgram and parse beside the fast paths", () => {
	const { parseProgram, toEstreeObject } =
		require("../../../lib/javascript/syntax").parser;

	it("should read ES5's `do`-`while` semicolon and object literals without the pooled key record", () => {
		const program = /** @type {import("estree").Program} */ (
			toEstreeObject(
				/** @type {number} */ (
					parseProgram(
						fixture(
							"javascript",
							"parse-program-and-parse-beside-the-fast-paths-should-read-es5-s-do-while"
						),
						0,
						{
							ecmaVersion: 5,
							sourceType: "script"
						}
					)
				)
			)
		);

		expect(program.body.map((statement) => statement.type)).toEqual([
			"DoWhileStatement",
			"ExpressionStatement"
		]);
		// The tree reads the same.
		expect(
			typeof parseProgram(
				fixture(
					"javascript",
					"parse-program-and-parse-beside-the-fast-paths-should-read-es5-s-do-while"
				),
				0,
				{ ecmaVersion: 5, sourceType: "script" }
			)
		).toBe("number");
		// ES5 needs the semicolon after a `do`-`while`.
		expect(() =>
			parseProgram(
				fixture(
					"javascript",
					"parse-program-and-parse-beside-the-fast-paths-should-read-es5-s-do-while-2"
				),
				0,
				{ ecmaVersion: 5, sourceType: "script" }
			)
		).toThrow(SyntaxError);
	});

	it("should read an export of an edition before import attributes", () => {
		const program = /** @type {import("estree").Program} */ (
			toEstreeObject(
				/** @type {number} */ (
					parseProgram(
						fixture(
							"javascript",
							"parse-program-and-parse-beside-the-fast-paths-should-read-an-export-of-an"
						),
						0,
						{
							ecmaVersion: 2020,
							sourceType: "module"
						}
					)
				)
			)
		);

		expect(program.body.map((statement) => statement.type)).toEqual([
			"VariableDeclaration",
			"ExportNamedDeclaration",
			"ExportNamedDeclaration"
		]);
		expect(
			typeof parseProgram(
				fixture(
					"javascript",
					"parse-program-and-parse-beside-the-fast-paths-should-read-an-export-of-an"
				),
				0,
				{ ecmaVersion: 2020, sourceType: "module" }
			)
		).toBe("number");
	});

	it("should throw an error it could go on past where no `parseError` takes it", () => {
		expect(() =>
			parseProgram(
				fixture(
					"javascript",
					"parser-parses-like-acorn-for-every-program-as-script-latest-98"
				),
				0,
				{ sourceType: "module" }
			)
		).toThrow("Identifier 'a' has already been declared");
	});
});

describe("parse error codes — one message naming two errors", () => {
	const {
		parseErrorCode,
		parseProgram
	} = require("../../../lib/javascript/syntax-parser");

	it.each([
		["", "strict-octal-literal", "module"],
		["-2", "invalid-or-missing-exponent", "module"],
		["-3", "await-binding-identifier-in-static-block", "module"],
		["-4", "arguments-in-class", "module"],
		["-5", "invalid-or-missing-exponent", "script"]
	])(
		"reports the code of the error raised (%s)",
		(suffix, expected, sourceType) => {
			const source = fixture(
				"javascript",
				`parser-error-codes-one-message-names-two-errors${suffix}`
			);
			/** @type {string[]} */
			const codes = [];
			parseProgram(source, 0, {
				sourceType: /** @type {"module" | "script"} */ (sourceType),
				parseError: (input, code) => {
					codes.push(code);
				}
			});
			expect(codes[0]).toBe(expected);
		}
	);

	it("reads a message alone as the error its position cannot tell apart", () => {
		expect(parseErrorCode("Invalid number (1:0)")).toBe(
			"invalid-or-missing-exponent"
		);
		expect(parseErrorCode("Invalid number (1:0)", "010", 0)).toBe(
			"strict-octal-literal"
		);
	});
});
