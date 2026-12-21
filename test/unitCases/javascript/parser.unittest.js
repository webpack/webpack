"use strict";

const { fixture, fixtures } = require("../../helpers/fixture");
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

const { reportable } = require("../../../tooling/compare-js-tools");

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
	describe("lazy comments", () => {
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
				expect(
					parser._isAsiPosition(1, { type: "Identifier", name: "a" })
				).toBe(false);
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
				expect(
					parser._isAsiPosition(1, { type: "Identifier", name: "a" })
				).toBe(true);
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
				expect(
					parser._isAsiPosition(/** @type {number} */ (pos), {
						type: "Identifier",
						name: "a"
					})
				).toBe(false);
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

	describe("owned operator scanner", () => {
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
	});
});

describe("WebpackParser fast paths", () => {
	const { WebpackParser } = require("../../../lib/javascript/syntax-parser");

	/** @type {import("../../../lib/javascript/syntax-parser").Options} */
	const lazyOptions = {
		ecmaVersion: "latest",
		sourceType: "script"
	};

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

// The owned validator runs on a parse only for a pattern the host engine
// rejected; the base tokenizer validates every literal, as acorn does.
/** @type {import("acorn").ecmaVersion[]} */
const ECMA_VERSIONS = [5, 2015, 2017, 2018, 2020, 2022, 2024, 2025, "latest"];

// Each a regexp literal, as `/pattern/flags;`.
const PATTERNS = fixtures("javascript")
	.filter(({ name }) => /^reg-exp-validator-/.test(name))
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

/** @typedef {Omit<EstreeParseOptions & import("acorn").Options, "onComment" | "onToken">} OptionSet options both parsers read alike */
/** @typedef {{ ast: ReturnType<typeof plain>, comments: ReturnType<typeof plain>, tokens: ReturnType<typeof plain> } | { error: string, pos: number | undefined, loc: ReturnType<typeof plain>, raisedAt: number | undefined }} Outcome what a parser makes of a program, as plain data */

describe("Parser", () => {
	describe("static entry points", () => {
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
 * A parsed tree as plain data, whose children a test may replace by the ids
 * they were written as.
 * @param {AstValue} node a parsed node
 * @returns {WrittenNode} the same object
 */
const asWritten = (node) => /** @type {WrittenNode} */ (node);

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
	const { SourceProcessor } = require("../../../lib/javascript/syntax");

	/** @typedef {import("../../../lib/javascript/syntax-parser").JavascriptPath} JavascriptPath */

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
		/** @type {InstanceType<typeof import("../../../lib/javascript/syntax").SourceProcessor<string>>} */
		const processor = new SourceProcessor();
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
			.process(source, { state: "run" });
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
		const processor = new SourceProcessor().use({
			[NodeType.FunctionDeclaration]: (path) => path.skipChildren(),
			[NodeType.Identifier]: (path) => {
				names.push(path.name());
				if (path.name() === "stop") path.stop();
			}
		});
		processor.process(
			fixture(
				"javascript",
				"javascript-source-processor-skips-a-node-s-children-stops-and-fires-every"
			)
		);
		processor.process(
			fixture(
				"javascript",
				"javascript-source-processor-skips-a-node-s-children-stops-and-fires-every-2"
			)
		);
		expect(names).toEqual(["c", "stop", "e"]);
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
});

describe("parseProgram", () => {
	const {
		A,
		NodeType,
		parseProgram,
		toEstreeObject
	} = require("../../../lib/javascript/syntax-parser");
	const { SourceProcessor } = require("../../../lib/javascript/syntax");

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
			new SourceProcessor()
				.use([NodeType.Identifier], () => {
					parseProgram(
						fixture(
							"javascript",
							"parse-program-refuses-an-estree-parse-a-visitor-starts-as-a-tree-parse"
						)
					);
				})
				.process(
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
			new SourceProcessor()
				.use([NodeType.Identifier], () => {
					readParsedTree(new SyntaxTree(), "");
				})
				.process(
					fixture(
						"javascript",
						"parse-program-lets-the-last-tree-go-once-an-estree-parse-starts"
					),
					{ sourceType: "script" }
				)
		).toThrow("a visitor cannot swap the tree it walks");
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
		new SourceProcessor()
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
					).toThrow(/process\(\) is running/);
				}
			})
			.process(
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
