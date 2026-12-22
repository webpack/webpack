"use strict";

// cspell:ignore Unsyntactic

const fs = require("fs");
const path = require("path");
const acorn = require("acorn");
const JavascriptParser = require("../../../lib/javascript/JavascriptParser");
const { validateRegExpLiteral } = require("../../../lib/javascript/regexp");
const { SourceProcessor } = require("../../../lib/javascript/syntax");
const parser = require("../../../lib/javascript/syntax-parser");
const { fixture, fixtures } = require("../../helpers/fixture");
const { estree, parse, plain } = require("../../helpers/javascriptParse");

/** @import { Identifier, Program } from "estree" */
/** @import { CollectedComment, EstreeSource as EstreeNode, JavascriptParseOptions, Options, SyntaxTree as Tree, Token, TreeValue } from "../../../lib/javascript/syntax-parser.js" */
/** @import { JsonValue } from "../../../lib/fs/fs.js" */
/** @import { AstNode, AstValue } from "../../../tooling/compare-js-tools.js" */
/** @typedef {import("estree").SimpleCallExpression & { range?: [number, number] }} Call */
/** @typedef {ArrayBuffer & { transfer?: (length?: number) => ArrayBuffer }} TransferableBuffer an `ArrayBuffer`, whose `transfer` older runtimes lack */
/**
 * acorn's exports, with those its typings omit as the port's contract types them.
 * @typedef {typeof acorn & Pick<typeof parser, "isIdentifierChar" | "isIdentifierStart" | "isNewLine" | "keywordTypes" | "tokContexts">} AcornExports
 */

const {
	A,
	Field,
	Flag,
	LEGACY_ASSERT_ATTRIBUTES,
	NodeType,
	Parser,
	ParserPosition,
	ParserSourceLocation,
	Part,
	ScopeLog,
	SyntaxTree,
	WebpackParser,
	defaultOptions,
	fromEstreeObject,
	getOptions,
	parseErrorCode,
	parseProgram,
	parsedTree,
	readParsedTree,
	releaseParserCaches,
	takeParsedTree,
	toEstreeObject
} = parser;
const acornPort = /** @type {AcornExports} */ (acorn);

/**
 * @param {string} name a JavaScript fixture
 * @returns {string} its source
 */
const js = (name) => fixture("javascript", name);

const NAME = js(
	"parse-program-lets-the-last-tree-go-once-an-estree-parse-starts"
);
const OTHER_NAME = js(
	"parse-program-refuses-an-estree-parse-a-visitor-starts-as-a-tree-parse"
);
const TWO_LINES = js(
	"webpack-parser-automatic-semicolon-insertion-should-keep-splitting-statements-at"
);
const CALL = js(
	"syntax-tree-builds-only-the-fields-asked-for-then-the-rest-on-the-same-object"
);
const REDECLARED = js("parse-program-reads-past-let-a-let-a");
// 140000 statements, past what a released tree keeps for the next one
const LARGE = js(
	"syntax-tree-copies-a-large-tree-s-columns-for-its-lazy-objects-and-frees-its-own"
);

/**
 * @param {string} source a program
 * @param {JavascriptParseOptions=} options what to read it as
 * @returns {{ tree: Tree, program: number, statement: (index: number) => number }} its tree, taken off the parser, with the program and its statements
 */
const parseTree = (source, options) => {
	const program = /** @type {number} */ (parseProgram(source, 0, options));
	const tree = /** @type {Tree} */ (takeParsedTree());
	return {
		tree,
		program,
		statement: (index) => tree.field(index, Field.body, program)
	};
};

/**
 * @param {string} source a script
 * @param {Tree=} tree the tree to write
 * @returns {{ tree: Tree, program: number }} the tree written and its program
 */
const parseInto = (source, tree = new SyntaxTree()) => ({
	tree,
	program: /** @type {number} */ (
		new WebpackParser(
			{ ecmaVersion: "latest", sourceType: "module", syntaxTree: tree },
			source
		).parse()
	)
});

/**
 * @param {string} source a program
 * @param {() => void} visit what a visitor of its names runs
 * @returns {() => void} the walk
 */
const walkNames = (source, visit) => () => {
	new SourceProcessor()
		.use([NodeType.Identifier], visit)
		.process(source, { sourceType: "script" });
};

describe("JavascriptParser", () => {
	/**
	 * @param {string=} source source the parser maps
	 * @param {[number, number]=} current current statement range
	 * @param {[number, number]=} previous previous statement range
	 * @returns {JavascriptParser} parser positioned in `current`
	 */
	const parserOver = (source, current, previous) => {
		const over = new JavascriptParser("auto");
		if (source !== undefined) over._source = source;
		over.statementPath =
			current === undefined ? [] : [{ type: "EmptyStatement", range: current }];
		if (previous !== undefined) {
			over.prevStatement = { type: "EmptyStatement", range: previous };
		}
		return over;
	};

	it("should memoize a comment's value and accept explicit writes", () => {
		const [comment] = parse(
			js(
				"webpack-parser-lazy-comments-should-memoize-and-accept-explicit-value-writes"
			)
		).comments;
		expect([comment.value, comment.value]).toEqual([" abc", " abc"]);
		comment.value = "override";
		comment.range = [1, 2];
		expect([comment.value, comment.range]).toEqual(["override", [1, 2]]);
	});

	it("should map positions across CRLF, CR, LS and PS line breaks", () => {
		const source = js(
			"webpack-parser-lazy-comments-should-map-positions-across-crlf-cr-ls-and-ps-line"
		);
		const mapper = parserOver(source);
		expect(
			parse(source).comments.map((comment) => mapper.getLocation(comment))
		).toMatchObject(
			[1, 2, 3, 4, 5].map((line) => ({ start: { line, column: 0 } }))
		);
	});

	it("should derive ASI positions from the source text", () => {
		// no real semicolon: the end and, by the statement before, the start
		const inserted = parserOver(TWO_LINES, [2, 3], [0, 1]);
		expect([2, 3].map((at) => inserted.isAsiPosition(at))).toEqual([
			true,
			true
		]);
		inserted.unsetAsiPosition(3);
		expect(inserted.isAsiPosition(3)).toBe(false);
		const written = parserOver("x;\ny;", [3, 5], [0, 2]);
		expect([3, 4, 5].map((at) => written.isAsiPosition(at))).toEqual([
			false,
			false,
			false
		]);
		written.setAsiPosition(5);
		expect(written.isAsiPosition(5)).toBe(true);
		// without a source every end is one, and outside a statement none is asked for
		expect(parserOver(undefined, [0, 1]).isAsiPosition(1)).toBe(true);
		expect(() => parserOver().isAsiPosition(0)).toThrow("Not in statement");
	});

	// a lone slash is a token, no comment; the parens around a node are none of its range
	it.each(
		/** @type {[string, number, boolean][]} */ ([
			["a,b", 1, false],
			["a ,b", 1, false],
			["a\t,b", 1, false],
			["a//c\n,b", 1, false],
			["a/* c */,b", 1, false],
			["(a),b", 2, false],
			["((a)),b", 3, false],
			["(a) ,b", 2, false],
			["(a);b", 2, false],
			["a\nb", 1, true],
			["a//c\nb", 1, true],
			["a/* c */\nb", 1, true],
			["a", 1, true],
			["a/* c */", 1, true],
			["a/b", 1, true]
		])
	)(
		"should read the end of the name in %j at %i as ASI: %s",
		(source, at, asi) => {
			expect(
				parserOver(source)._isAsiPosition(at, { type: "Identifier", name: "a" })
			).toBe(asi);
		}
	);

	it("should keep where a module reads `<!--` as operators", () => {
		const name =
			"webpack-parser-owned-operator-scanner-should-keep-where-a-module-reads-html-open-as-operators";
		for (const type of /** @type {("module" | "auto")[]} */ ([
			"module",
			"auto"
		])) {
			const { tree } = JavascriptParser._parseTree(js(name), type, false);
			expect(tree.htmlOpensAsOperators()).toEqual([30, 43]);
			tree.release();
		}
		// a script, as the fallback of `auto` reads it, takes a comment there
		const { tree, comments } = JavascriptParser._parseTree(
			js(`${name}-2`),
			"auto",
			false
		);
		expect(tree.htmlOpensAsOperators()).toEqual([]);
		expect(comments.map((comment) => comment.value)).toEqual(["b"]);
		tree.release();
	});
});

describe("parser classes", () => {
	/** @type {Options} */
	const lazyOptions = { ecmaVersion: "latest", sourceType: "script" };
	const source = js(
		"webpack-parser-acorn-override-fast-path-gates-finds-a-fast-construction-s-shape"
	);

	it("should reclassify a cached word for a second keyword set", () => {
		// each parse retypes the slot the one before it typed
		const word = js(
			"webpack-parser-identifier-word-cache-should-reclassify-a-cached-word-for-a"
		);
		for (let round = 0; round < 2; round++) {
			expect(() => estree(word)).not.toThrow();
			expect(() =>
				estree(word, { ecmaVersion: 3, allowReserved: false })
			).toThrow(/'abstract' is reserved/);
		}
	});

	it("should keep single-char tails for direct getTokenFromCode calls", () => {
		// `nextToken` finishes a plain `=` or `.` itself
		const direct = new WebpackParser(
			{ ecmaVersion: "latest" },
			js(
				"webpack-parser-owned-operator-scanner-should-keep-single-char-tails-for-direct"
			)
		);
		direct.getTokenFromCode(61);
		expect([direct.type, direct.value]).toEqual([parser.tokTypes.eq, "="]);
		direct.pos = 2;
		direct.getTokenFromCode(46);
		expect(direct.type).toBe(parser.tokTypes.dot);
	});

	it("builds fast- and slow-constructed parsers with one field layout, which parsing keeps", () => {
		const parsed = js(
			"webpack-parser-acorn-override-fast-path-gates-adds-no-field-to-a-parser-while-it"
		);
		const fast = new WebpackParser(lazyOptions, parsed);
		// a `checkPrivateFields` given as undefined fails the fast gate
		const slow = new WebpackParser(
			{ ...lazyOptions, checkPrivateFields: undefined },
			parsed
		);
		const fields = Object.keys(fast);
		expect(Object.keys(slow)).toEqual(fields);
		expect(Object.keys(fast.options)).toEqual(Object.keys(defaultOptions));
		for (const built of [fast, slow]) {
			built.parse();
			expect(Object.keys(built)).toEqual(fields);
			expect(built.inTemplateElement).toBe(false);
		}
	});

	it("fills in the options a caller left out, on a copy of the defaults", () => {
		const defaults = { ...defaultOptions };
		const onToken = () => {};
		// an inherited option is not the caller's own, so its default stands
		const inherited = /** @type {{ sourceType?: "module" }} */ (
			Object.create({ sourceType: "module" })
		);
		const options = getOptions(
			Object.assign(inherited, {
				ecmaVersion: /** @type {const} */ (2020),
				onToken,
				strict: undefined,
				unknown: true
			})
		);
		expect(options).toEqual({
			...defaults,
			allowReserved: false,
			ecmaVersion: 11,
			onToken,
			strict: undefined
		});
		expect(Object.keys(options)).toEqual(Object.keys(defaultOptions));
		expect(defaultOptions).toEqual(defaults);
		// each fast-built parser has a copy of its own to write to
		const first = new WebpackParser(lazyOptions, source);
		const second = new WebpackParser(lazyOptions, source);
		first.options.sourceType = "module";
		expect(second.options.sourceType).toBe("script");
	});

	// twice: the first round builds each shape, the second finds it again
	it("finds a fast construction's shape by each option it varies with", () => {
		/** @type {Partial<Options>[]} */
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
		for (const variant of [...variants, ...variants]) {
			const options = { ...lazyOptions, ...variant };
			const built = new WebpackParser(options, source);
			const expected = getOptions(options);
			for (const name of /** @type {const} */ ([
				"ecmaVersion",
				"sourceType",
				"strict",
				"allowHashBang"
			])) {
				expect(built.options[name]).toBe(expected[name]);
			}
			// the parser reads these by truthiness, and the shape keeps booleans
			for (const name of /** @type {const} */ ([
				"allowReturnOutsideFunction",
				"allowImportExportEverywhere",
				"allowAwaitOutsideFunction",
				"allowSuperOutsideMethod"
			])) {
				expect(Boolean(built.options[name])).toBe(Boolean(expected[name]));
			}
			expect(built.strict).toBe(
				options.sourceType === "module" || options.strict === true
			);
			expect(built.pos).toBe(built.options.allowHashBang ? 3 : 0);
		}
	});

	it("releases the parser caches on the compiler's done and failed hooks", () => {
		const Compiler = require("../../../lib/Compiler");
		const {
			getNormalizedWebpackOptions
		} = require("../../../lib/config/normalization");
		const JavascriptModulesPlugin = require("../../../lib/javascript/JavascriptModulesPlugin");

		const compiler = new Compiler(__dirname, getNormalizedWebpackOptions({}));
		new JavascriptModulesPlugin().apply(compiler);
		for (const hook of [compiler.hooks.done, compiler.hooks.failed]) {
			expect(hook.taps.map((tap) => tap.fn)).toContain(releaseParserCaches);
		}
		compiler.hooks.failed.call(new Error("test"));
		releaseParserCaches();
		releaseParserCaches();
		const code = js(
			"webpack-parser-acorn-override-fast-path-gates-release-parser-caches-parses"
		);
		expect([
			...WebpackParser.tokenizer(code, {
				ecmaVersion: "latest",
				sourceType: "module"
			})
		]).toHaveLength(20);
	});

	// webpack owns the parser; a package named `acorn-…` is not the one meant
	it("keeps acorn out of every lib file and of webpack's dependencies", () => {
		/**
		 * @param {string} directory directory to scan
		 * @returns {string[]} the files under it that require acorn
		 */
		const offendersIn = (directory) => {
			/** @type {string[]} */
			const offenders = [];
			for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
				const file = path.join(directory, entry.name);
				if (entry.isDirectory()) {
					offenders.push(...offendersIn(file));
				} else if (
					entry.name.endsWith(".js") &&
					/\brequire\s*\(\s*["']acorn["'/]/.test(fs.readFileSync(file, "utf8"))
				) {
					offenders.push(file);
				}
			}
			return offenders;
		};
		expect(offendersIn(path.resolve(__dirname, "../../../lib"))).toEqual([]);
		expect(require("../../../package.json").dependencies).not.toHaveProperty(
			"acorn"
		);
	});
});

describe("agreement with acorn beside the trees", () => {
	// Each a regexp literal, as `/pattern/flags;`.
	const PATTERNS = fixtures("javascript")
		.filter(({ name }) => name.startsWith("reg-exp-validator-"))
		.map(({ source }) => source);

	/**
	 * @param {() => void} read reads a regexp literal
	 * @returns {string} `parsed`, or the error it threw
	 */
	const verdictOf = (read) => {
		try {
			read();
			return "parsed";
		} catch (err) {
			return /** @type {Error} */ (err).message;
		}
	};

	// A parse validates only what the host engine rejected; the base tokenizer
	// validates every literal, as acorn does.
	it.each(
		/** @type {import("acorn").ecmaVersion[]} */ ([
			5,
			2015,
			2017,
			2018,
			2020,
			2022,
			2024,
			2025,
			"latest"
		])
	)(
		"rejects and accepts the same patterns at ecmaVersion %s",
		(ecmaVersion) => {
			/** @type {{ source: string, ours: string, theirs: string }[]} */
			const differences = [];
			let rejected = 0;
			for (const source of PATTERNS) {
				const ours = verdictOf(() => {
					Array.from(Parser.tokenizer(source, { ecmaVersion }));
				});
				const theirs = verdictOf(() => {
					acorn.parse(source, { ecmaVersion });
				});
				if (ours !== theirs) differences.push({ source, ours, theirs });
				if (theirs !== "parsed") rejected++;
			}
			// acorn 8.19.2 takes groups in sequential disjunctions for alternatives
			const sequential = [
				"reg-exp-validator-pattern-35",
				"reg-exp-validator-pattern-40"
			].map(js);
			expect(differences).toEqual(
				ecmaVersion === "latest" || ecmaVersion >= 2025
					? sequential.map((source) => ({
							source,
							ours: `Invalid regular expression: ${source.slice(0, source.lastIndexOf("/") + 1)}: Duplicate capture group name (1:1)`,
							theirs: "parsed"
						}))
					: []
			);
			// the corpus is meant to exercise the error paths, not only the happy ones
			expect(rejected).toBeGreaterThan(PATTERNS.length / 4);
		}
	);

	it("normalizes options like acorn", () => {
		const warn = jest.spyOn(console, "warn").mockImplementation(() => {});
		try {
			// each module copy warns once that a missing `ecmaVersion` means 2020
			jest.isolateModules(() => {
				const copy = require("../../../lib/javascript/syntax-parser");

				const options = copy.getOptions(undefined);
				expect(options).toEqual({
					...copy.defaultOptions,
					allowReserved: false,
					ecmaVersion: 11
				});
				expect(options).not.toBe(copy.defaultOptions);
				copy.getOptions({});
			});
			expect(warn.mock.calls).toEqual([
				[expect.stringMatching(/ecmaVersion is required/)]
			]);
		} finally {
			warn.mockRestore();
		}
		const options = {
			ecmaVersion: /** @type {const} */ ("latest"),
			sourceType: /** @type {const} */ ("commonjs"),
			allowAwaitOutsideFunction: true
		};
		for (const read of [
			() => Parser.tokenizer(NAME, options),
			() => acorn.parse(NAME, options)
		]) {
			expect(read).toThrow(
				/allowAwaitOutsideFunction with sourceType: commonjs/
			);
		}
		// The three only a node reads are left out; webpack adds its own hook.
		const nodeOptions = ["program", "directSourceFile", "startLocation"];
		expect(Object.keys(defaultOptions).sort()).toEqual(
			[
				...Object.keys(acornPort.defaultOptions).filter(
					(name) => !nodeOptions.includes(name)
				),
				"onTokenRead"
			].sort()
		);
	});

	it.each([true, false])(
		"reports inserted semicolons and trailing commas, located: %s",
		(locations) => {
			const source = js(
				"parser-static-entry-points-reports-inserted-semicolons-and-trailing-commas-like"
			);
			/**
			 * @param {(code: string, options: import("acorn").Options) => void} read the parser
			 * @returns {JsonValue[][]} each semicolon and comma reported
			 */
			const eventsOf = (read) => {
				/** @type {JsonValue[][]} */
				const events = [];
				read(source, {
					ecmaVersion: "latest",
					locations,
					allowReturnOutsideFunction: true,
					onInsertedSemicolon: (end, loc) => {
						events.push(["semicolon", end, loc ? plain(loc) : null]);
					},
					onTrailingComma: (end, loc) => {
						events.push(["comma", end, loc ? plain(loc) : null]);
					}
				});
				return events;
			};
			const theirs = eventsOf(acorn.parse);
			expect(theirs).not.toHaveLength(0);
			expect(
				eventsOf((code, options) => {
					estree(
						code,
						/** @type {import("../../helpers/javascriptParse").EstreeParseOptions} */ (
							options
						)
					);
				})
			).toEqual(theirs);
		}
	);

	it("reports comments it collects, and tokens located as acorn's", () => {
		const source = js(
			"parse-program-collects-comments-and-reports-them-to-on-comment-in-one-parse"
		);
		/** @type {CollectedComment[]} */
		const lazyComments = [];
		/** @type {string[]} */
		const reported = [];
		/** @type {Token[]} */
		const tokens = [];
		const onTokenRead = jest.fn();
		new WebpackParser(
			{
				ecmaVersion: "latest",
				locations: true,
				lazyComments,
				onToken: tokens,
				onTokenRead,
				onComment: (block, text) => reported.push(text)
			},
			source
		).parse();
		expect(onTokenRead).toHaveBeenCalledTimes(tokens.length);
		expect(reported).toEqual(["x", " a ", " c"]);
		expect(lazyComments.map((comment) => comment.value)).toEqual(reported);
		/** @type {import("acorn").Token[]} */
		const expected = [];
		acorn.parse(source, {
			ecmaVersion: "latest",
			locations: true,
			onToken: expected
		});
		expect(plain(tokens.map((token) => token.loc))).toEqual(
			plain(expected.map((token) => token.loc))
		);
	});

	it("shares acorn's position helpers, character classes and token tables", () => {
		const input = "a\nbb\r\nccc\u2028d";
		for (const offset of [0, 1, 2, 4, 5, 6, 7, 10, 11, 12]) {
			expect(plain(parser.getLineInfo(input, offset))).toEqual(
				plain(acornPort.getLineInfo(input, offset))
			);
		}
		for (const Class of [parser.Position, ParserPosition]) {
			expect(new Class(2, 3).offset(4)).toEqual(new Class(2, 7));
		}
		const start = new ParserPosition(2, 3);
		expect(
			new ParserSourceLocation({ sourceFile: "f.js" }, start, start).source
		).toBe("f.js");
		for (const code of [
			0x24, 0x30, 0x41, 0x5f, 0x61, 0xaa, 0x2118, 0x309b, 0x10000, 0xe0001,
			0x200c, 0xb7, 0x300
		]) {
			for (const astral of [true, false]) {
				for (const name of /** @type {const} */ ([
					"isIdentifierStart",
					"isIdentifierChar"
				])) {
					expect(parser[name](code, astral)).toBe(
						acornPort[name](code, astral)
					);
				}
			}
		}
		for (const code of [10, 13, 0x2028, 0x2029, 32, 0xa0]) {
			expect(parser.isNewLine(code)).toBe(acornPort.isNewLine(code));
		}
		for (const name of /** @type {const} */ (["tokTypes", "keywordTypes"])) {
			expect(Object.keys(parser[name]).sort()).toEqual(
				Object.keys(acornPort[name]).sort()
			);
		}
		expect(Object.keys(parser.tokContexts).sort()).toEqual(
			Object.keys(acornPort.tokContexts)
				.map((name) =>
					name.replace(/_([a-z])/g, (_, character) => character.toUpperCase())
				)
				.sort()
		);
	});
});

describe("SyntaxTree", () => {
	/**
	 * @param {string} source a script
	 * @returns {{ tree: Tree, node: number }} its tree and first expression
	 */
	const expressionOf = (source) => {
		const { tree, statement } = parseTree(source);
		return { tree, node: tree.field(0, Field.expression, statement(0)) };
	};

	it("builds a child's object when its field is first read, on the same object", () => {
		const { tree, node } = expressionOf(CALL);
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
		expect(call.callee).toBe(call.callee);
		expect(call.arguments).toBe(call.arguments);
		expect(tree.estree(node)).toBe(call);
		expect(plain(call)).toMatchObject({
			callee: { name: "f" },
			arguments: [{ name: "a" }, { name: "b" }],
			optional: false
		});
		expect(call.range).toEqual([0, 7]);
		call.range = [1, 6];
		expect(call.range).toEqual([1, 6]);
		// a field set replaces the child it read, and stays enumerable
		/** @type {Identifier} */
		const callee = { type: "Identifier", name: "g" };
		call.callee = callee;
		expect(call.callee).toBe(callee);
		expect(Object.keys(call)).toContain("callee");
	});

	it("builds a lazy object's child once it is read, and maps it back", () => {
		const { tree, node } = expressionOf(CALL);
		const call = /** @type {Call} */ (tree.lazyEstree(node));
		// children live on the prototype until read, so they are no own keys
		expect(Object.keys(call)).not.toContain("callee");
		expect(call.callee).toBe(call.callee);
		expect(tree.nodeOf(call.callee)).toBe(tree.field(0, Field.callee, node));
		/** @type {Identifier} */
		const callee = { type: "Identifier", name: "g" };
		expect(tree.nodeOf(callee)).toBe(0);
		call.callee = callee;
		expect(call.callee).toBe(callee);
		expect(tree.lazyEstree(0)).toBeNull();
		// resetting the tree leaves a made object reading its own copy
		tree.reset();
		expect(call.arguments).toMatchObject([{ name: "a" }, { name: "b" }]);
		// an object `estree` made first is not served
		const other = expressionOf(CALL);
		const eager = other.tree.estree(other.node);
		const lazy = /** @type {Call} */ (other.tree.lazyEstree(other.node));
		expect(lazy).not.toBe(eager);
		expect(other.tree.nodeOf(lazy)).toBe(other.node);
		expect(lazy.arguments).toHaveLength(2);
		// a tree whose lazy objects were never made has none to hand columns to
		const empty = new SyntaxTree();
		expect([empty.nodeOf(call), empty.lazyEstree(0)]).toEqual([0, null]);
		empty.release();
		expect(empty.nodeOf(call)).toBe(0);
	});

	it.each([
		[
			"import",
			"syntax-tree-reads-children-legacy-assert-and-pinned-nodes-of-a-tree-and-a-view"
		],
		[
			"re-export",
			"syntax-tree-marks-legacy-assert-on-a-re-export-and-writes-one-an-edition-before"
		],
		["star re-export", "syntax-tree-marks-legacy-assert-on-an-export-all"]
	])("marks legacy assert on an %s, not `with`", (_kind, name) => {
		const { tree, statement } = parseTree(js(name));
		for (const [index, legacy] of [true, false].entries()) {
			const node = statement(index);
			expect(tree.legacyAssert(node)).toBe(legacy);
			expect(tree.object(node)).toBe(tree.estree(node));
			const { attributes } =
				/** @type {{ attributes: { [key: symbol]: boolean | undefined } }} */ (
					/** @type {AstValue} */ (tree.estree(node))
				);
			expect(attributes[LEGACY_ASSERT_ATTRIBUTES]).toBe(legacy || undefined);
		}
		tree.release();
	});

	it("writes no attributes in an edition before them", () => {
		for (const name of ["a-re-export", "a-star-re-export"]) {
			const { tree, statement } = parseTree(
				js(
					`syntax-tree-marks-legacy-assert-on-${name}-and-writes-one-an-edition-before-2`
				),
				{ ecmaVersion: 2020 }
			);
			expect(tree.legacyAssert(statement(0))).toBe(false);
			expect(tree.fieldCount(Field.attributes, statement(0))).toBe(0);
			tree.release();
		}
	});

	it("reads a pinned source after its tree is reused", () => {
		const name =
			"syntax-tree-reads-children-legacy-assert-and-pinned-nodes-of-a-tree-and-a-view";
		const { tree, statement } = parseTree(js(name));
		const node = statement(0);
		const pinned = tree.pinSource();
		tree.release();
		parseTree(js(`${name}-2`)).tree.release();
		expect(parser.lazyObjectOfSource(pinned, node)).toMatchObject({
			source: { value: "./a" }
		});
	});

	it("skips holes and empty fields when pushing children", () => {
		/**
		 * @param {Tree} tree a tree
		 * @param {number} node one of its nodes
		 * @returns {number[]} the types of its children
		 */
		const childTypes = (tree, node) => {
			/** @type {number[]} */
			const children = [];
			tree.pushChildren(node, children);
			return children.map((child) => tree.type(child));
		};
		const name =
			"syntax-tree-skips-holes-and-empty-fields-when-pushing-children";
		const { tree, node } = expressionOf(js(name));
		expect(childTypes(tree, node)).toEqual([
			NodeType.Identifier,
			NodeType.MemberExpression
		]);
		// no node type has the id 0, and a name holds no node
		expect(childTypes(tree, 0)).toEqual([]);
		expect(childTypes(tree, tree.field(1, Field.elements, node))).toEqual([]);
		tree.release();

		// legacy `assert` is kept on each export an ESTree program is written with
		const source = js(`${name}-2`);
		const module = /** @type {Program} */ (
			toEstreeObject(parseProgram(source))
		);
		const statements =
			/** @type {{ attributes?: import("estree").ImportAttribute[] }[]} */ (
				module.body
			);
		// an edition before import attributes leaves them off
		delete statements[2].attributes;
		delete statements[3].attributes;
		const root = fromEstreeObject(module, source);
		const written = /** @type {Tree} */ (takeParsedTree());
		written.lazyEstree(root);
		expect(
			[0, 1, 2, 3].map((index) =>
				written.legacyAssert(written.field(index, Field.body, root))
			)
		).toEqual([true, true, false, false]);
		// a local export has no declaration, the field the walk skips
		expect(childTypes(written, written.field(3, Field.body, root))).toEqual([
			NodeType.ExportSpecifier
		]);
		written.release();
	});

	it("parses into its own tree, with its own options, when a callback parses again", () => {
		const nested =
			"syntax-tree-parses-into-its-own-tree-when-a-hashbang-callback-parses-again";
		const parseAgain = () => {
			parseProgram(js(`${nested}-2`));
		};
		const { tree, program } = parseTree(js(nested), { onComment: parseAgain });
		expect(tree.lazyEstree(program)).toMatchObject({
			body: [{ expression: { callee: { name: "foo" } } }]
		});
		tree.release();
		parseTree(js(`${nested}-3`), {
			sourceType: "auto",
			onComment: parseAgain
		}).tree.release();

		const name =
			"syntax-tree-keeps-its-records-when-a-token-callback-parses-again";
		const source = js(name);
		const outer = parseProgram(source, 0, {
			onToken: (token) => {
				if (token.value === "marker") parseProgram(js(`${name}-2`));
			}
		});
		expect(plain(toEstreeObject(outer))).toEqual(
			plain(
				acorn.parse(source, { ecmaVersion: "latest", sourceType: "module" })
			)
		);
	});

	it("reads every scalar and field of a node, and none where it has none", () => {
		const { tree, node } = expressionOf(
			js("syntax-tree-reads-a-node-as-the-css-and-html-paths-read-theirs")
		);
		const callee = tree.field(0, Field.callee, node);
		const regex = tree.field(1, Field.arguments, node);
		const spread = tree.field(2, Field.arguments, node);
		expect([tree.type(node), tree.type(callee)]).toEqual([
			NodeType.CallExpression,
			NodeType.MemberExpression
		]);
		expect([tree.range(node), tree.start(regex), tree.end(regex)]).toEqual([
			[0, 19],
			8,
			12
		]);
		expect([
			tree.flag(Flag.optional, node),
			tree.flag(Flag.computed, callee),
			tree.flag(Flag.optional, callee)
		]).toEqual([false, true, false]);
		expect([
			tree.fieldCount(Field.callee, node),
			tree.fieldCount(Field.arguments, node),
			tree.fieldCount(Field.body, node)
		]).toEqual([1, 3, 0]);
		expect([
			tree.field(1, Field.callee, node),
			tree.field(3, Field.arguments, node),
			tree.field(0, Field.body, node)
		]).toEqual([0, 0, 0]);
		expect([
			tree.name(tree.field(0, Field.object, callee)),
			tree.name(tree.field(0, Field.argument, spread)),
			tree.name(node)
		]).toEqual(["a", "c", ""]);
		expect([tree.value(regex), tree.value(node)]).toEqual([/x/g, ""]);
		expect([
			tree.textOf(Part.raw, regex),
			tree.textOf(Part.operator, node)
		]).toEqual(["/x/g", null]);
	});

	it.each([
		"writes-every-child-before-its-parent",
		"writes-every-child-before-its-parent-2",
		"writes-a-node-acorn-shares-between-two"
	])("numbers a child before its parent, under one parent: %s", (name) => {
		const { tree } = parseTree(
			js(`webpack-parser-writing-a-syntax-tree-${name}`)
		);
		/** @type {Set<number>} */
		const children = new Set();
		/** @type {string[]} */
		const misplaced = [];
		for (let node = 1; node <= tree._nodeCount; node++) {
			for (const field of Object.values(Field)) {
				for (let i = 0, n = tree.fieldCount(field, node); i < n; i++) {
					const child = tree.field(i, field, node);
					if (child === 0) continue;
					if (child >= node || children.has(child)) {
						misplaced.push(`${child} in ${node}`);
					}
					children.add(child);
				}
			}
		}
		expect(misplaced).toEqual([]);
	});

	describe("written by hand", () => {
		it("clears a flag and starts over after reset", () => {
			const tree = new SyntaxTree();
			const member = tree.add(NodeType.MemberExpression, 0, 4);
			tree.set(member, "computed", true);
			tree.set(member, "computed", false);
			const before = tree.estree(member);
			expect(before).toMatchObject({ computed: false });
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
			expect(tree.estree(block)).toMatchObject({ body: [] });
			expect(tree.estree(name)).toMatchObject({ name: null });
			expect(tree.estree(statement)).not.toHaveProperty("directive");
			expect(tree.name(name)).toBe("");
			expect(tree.value(tree.add(NodeType.Literal, 0, 1))).toBe("");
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

		it("takes a list by `set`, with a hole, and by `addList`", () => {
			const tree = new SyntaxTree();
			const items = [
				tree.addValueNode(NodeType.Identifier, 1, 2, "a"),
				tree.addValueNode(NodeType.Identifier, 4, 5, "b")
			];
			const names = [
				{ type: "Identifier", start: 1, end: 2, name: "a" },
				{ type: "Identifier", start: 4, end: 5, name: "b" }
			];
			const sparse = tree.addNode(NodeType.ArrayExpression, 0, 4, 0, 0);
			tree.set(sparse, "elements", [items[0], null]);
			expect(tree.estree(sparse)).toMatchObject({ elements: [names[0], null] });
			const list = tree.addList(items, 2);
			const array = tree.addNode(NodeType.ArrayExpression, 0, 6, 0, list);
			expect(plain(tree.estree(array))).toEqual({
				type: "ArrayExpression",
				start: 0,
				end: 6,
				elements: names
			});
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
			expect(
				[program, statement, tree.field(0, Field.expression, statement)].map(
					(node) => tree.range(node)
				)
			).toEqual([
				[0, 3],
				[1, 3],
				[1, 2]
			]);
		});

		it("builds parents written before their children, and deeper than the call stack", () => {
			const tree = new SyntaxTree();
			const array = tree.add(NodeType.ArrayExpression, 0, 3);
			const unary = tree.add(NodeType.UnaryExpression, 0, 3);
			tree.set(
				unary,
				"argument",
				tree.addValueNode(NodeType.Identifier, 2, 3, "a")
			);
			tree.set(array, "elements", [unary]);
			expect(tree.estree(array)).toMatchObject({
				elements: [{ argument: { name: "a" } }]
			});
			tree.reset();
			let node = tree.addValueNode(NodeType.Identifier, 0, 1, "deep");
			for (let i = 0; i < 100000; i++) {
				const outer = tree.add(NodeType.UnaryExpression, 0, 1);
				tree.set(outer, "argument", node);
				node = outer;
			}
			let object = /** @type {import("estree").Expression} */ (
				tree.estree(node)
			);
			while (object.type === "UnaryExpression") object = object.argument;
			expect(object).toMatchObject({ name: "deep" });
		});

		it("keeps a node's id when retyped, its fields empty until set", () => {
			const tree = new SyntaxTree();
			const test = tree.addValueNode(NodeType.Identifier, 6, 7, "t");
			const body = tree.add(NodeType.EmptyStatement, 9, 10);
			const loop = tree.add(NodeType.WhileStatement, 0, 10);
			tree.set(loop, "test", test);
			tree.set(loop, "body", body);
			// Retype until the slot column is full: the next retype grows it.
			while (tree._slotTop + 4 <= tree._slots.length) {
				tree.setTypeEmpty(loop, NodeType.ForStatement);
			}
			const capacity = tree._slots.length;
			tree.setTypeEmpty(loop, NodeType.ForStatement);
			expect(tree._slots.length).toBeGreaterThan(capacity);
			tree.set(loop, "test", test);
			tree.set(loop, "body", body);
			expect(tree.estreeObject(loop)).toMatchObject({
				type: "ForStatement",
				init: null,
				test: { type: "Identifier", name: "t" },
				update: null,
				body: { type: "EmptyStatement" }
			});
		});

		it("refuses an unknown type or field", () => {
			const tree = new SyntaxTree();
			expect(() => tree.add(0, 0, 1)).toThrow(/Unknown node type/);
			expect(() =>
				tree.addEstree({ type: "Unknown", start: 0, end: 1 })
			).toThrow(/Unknown node type Unknown/);
			const node = tree.add(NodeType.Identifier, 0, 1);
			expect(() => tree.set(node, "value", 1)).toThrow(/has no field value/);
		});
	});

	describe("columns", () => {
		// A runtime that transfers an ArrayBuffer frees the old one at once.
		const TRANSFERS =
			typeof (
				/** @type {TransferableBuffer} */ (new ArrayBuffer(0)).transfer
			) === "function";

		/**
		 * A release sizes the next tree after its own: size it back down.
		 * @returns {void}
		 */
		const shrink = () => {
			parseTree(NAME).tree.release();
		};

		it("copies a large tree's columns for its lazy objects and frees its own", () => {
			const { tree } = parseTree(LARGE);
			const program = /** @type {Program} */ (tree.lazyEstree(tree._nodeCount));
			const types = tree._types;
			tree.release();
			expect(program.body).toHaveLength(140000);
			expect(program.body[139999]).toMatchObject({
				expression: { type: "Identifier", name: "a", start: 279998 }
			});
			expect(types.byteLength === 0).toBe(TRANSFERS);
			shrink();
		});

		it("starts a large tree's values at the last one's length", () => {
			const source = LARGE.repeat(2);
			for (let round = 0; round < 2; round++) {
				const { tree, program, statement } = parseTree(source);
				expect(tree.fieldCount(Field.body, program)).toBe(280000);
				const last = tree.field(0, Field.expression, statement(279999));
				expect([tree.name(last), tree.start(last)]).toEqual(["a", 559998]);
				tree.release();
			}
			shrink();
		});

		it("hands a small tree's columns to the next tree, cleared", () => {
			const name =
				"syntax-tree-hands-a-small-tree-s-columns-to-the-next-tree-cleared";
			const { tree } = parseInto(js(name));
			const { _types: types, _values: values } = tree;
			tree.release();
			expect([tree._nodeCount, tree._valueCount, tree._listCount]).toEqual([
				0, 0, 0
			]);
			expect(
				values.every(
					(/** @type {TreeValue | undefined} */ value) => value === undefined
				)
			).toBe(true);
			const next = new SyntaxTree();
			expect(next._types).toBe(types);
			expect(next._values).toBe(values);
			const source = js(`${name}-2`);
			const { program } = parseInto(source, next);
			const fresh = parseInto(source);
			expect(next.estree(program)).toEqual(fresh.tree.estree(fresh.program));
			next.release();
		});

		it("hands columns on once only, and lets go of a large tree's values", () => {
			const name =
				"syntax-tree-hands-a-tree-s-columns-on-to-the-next-tree-once-only";
			const [first, second] = [name, `${name}-2`].map(
				(source) => parseInto(js(source)).tree
			);
			const types = second._types;
			first.release();
			// The spare is taken, so this tree's columns are not handed on.
			second.release();
			expect(new SyntaxTree()._types).not.toBe(types);
			const { tree } = parseInto(js(`${name}-3`));
			const values = tree._values;
			tree.release();
			expect(new SyntaxTree()._values).not.toBe(values);
		});

		it("keeps a list's items while an item written into it grows the column", () => {
			const name =
				"syntax-tree-keeps-a-list-s-items-while-an-item-written-into-it-grows-the-column";
			// Let go of, it leaves the next tree its list room exactly: the body's
			// list fits, and the export's one more name does not.
			parseInto(js(name)).tree.release();
			const { tree, program } = parseInto(js(`${name}-2`));
			const last = tree.field(
				tree.fieldCount(Field.body, program) - 1,
				Field.body,
				program
			);
			expect(plain(tree.estree(last))).toMatchObject({
				type: "ExportNamedDeclaration",
				specifiers: [{ local: { name: "a" } }, { local: { name: "b" } }]
			});
			tree.release();
		});

		it("lets go of a large tree's columns, and the next grows to its size", () => {
			const { tree } = parseInto(LARGE);
			const { _types: types, _nodeCount: nodes } = tree;
			tree.release();
			expect(types.byteLength === 0).toBe(TRANSFERS);
			const next = new SyntaxTree();
			expect(next._types).not.toBe(types);
			next.add(NodeType.Identifier, 0, 1);
			expect(next._types).toHaveLength(nodes + 1);
		});

		it("grows a new tree's columns from a node with no field", () => {
			const name =
				"parser-paths-only-the-tree-s-own-syntax-reaches-grows-a-new-tree-s-columns-from-a-node-with-no-field";
			// a tree past its reuse capacity is let go: the next parse starts empty
			parseProgram(js(name));
			const program = /** @type {number} */ (parseProgram(js(`${name}-2`)));
			expect(A.type(A.child(0, A.child(0, program)))).toBe(
				NodeType.ThisExpression
			);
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
				expect(reserve.mock.calls.map(([nodes]) => nodes)).toEqual([3]);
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
	});

	describe("the compiled ESTree writer", () => {
		/**
		 * Every column of a tree up to what it holds.
		 * @param {Tree} tree the tree
		 * @returns {(TreeValue | undefined)[][]} them as arrays
		 */
		const columnsOf = (tree) => [
			...[tree._types, tree._starts, tree._ends, tree._flags, tree._bases].map(
				(column) => Array.from(column.subarray(0, tree._nodeCount + 1))
			),
			Array.from(tree._slots.subarray(0, tree._slotTop)),
			Array.from(tree._listItems.subarray(0, tree._listItemTop)),
			tree._values.slice(0, tree._valueCount)
		];

		/**
		 * Writes an object both ways and expects the same columns.
		 * @param {EstreeNode} object the ESTree object
		 * @param {string} input the source its offsets point into
		 * @param {boolean=} skipUnknown whether unknown children write as no node
		 * @returns {void}
		 */
		const expectSameWrite = (object, input, skipUnknown = false) => {
			const compiled = new SyntaxTree();
			const twoPass = new SyntaxTree();
			try {
				const node = compiled.addEstree(object, input, skipUnknown);
				expect(twoPass._addEstreeInOrder(object, input, skipUnknown)).toBe(
					node
				);
				expect(columnsOf(compiled)).toEqual(columnsOf(twoPass));
			} finally {
				compiled.release();
				twoPass.release();
			}
		};

		it("writes the same tree as the two-pass write for real programs", () => {
			const root = path.resolve(__dirname, "../../..");
			for (const [
				input,
				sourceType
			] of /** @type {[string, "script" | "module"][]} */ ([
				[
					fs.readFileSync(
						path.join(root, "lib/javascript/JavascriptParser.js"),
						"utf8"
					),
					"script"
				],
				[
					fs.readFileSync(
						path.join(
							root,
							"test/configCases/parsing/no-estree-objects/syntax.js"
						),
						"utf8"
					),
					"module"
				],
				[
					js(
						"syntax-tree-the-compiled-estree-writer-writes-the-same-tree-as-the-two-pass"
					),
					"module"
				]
			])) {
				const program = acorn.parse(input, {
					ecmaVersion: "latest",
					sourceType,
					ranges: true
				});
				expectSameWrite(
					/** @type {EstreeNode} */ (/** @type {AstValue} */ (program)),
					input
				);
			}
		});

		it("writes every node type it knows, with no field set", () => {
			for (const type of Object.keys(NodeType)) {
				expectSameWrite({ type, start: 1, end: 2 }, "abc");
			}
		});

		it("hands a chain nested past its recursion to the two-pass write", () => {
			/** @type {EstreeNode} */
			let expression = { type: "Identifier", start: 0, end: 1, name: "a" };
			for (let i = 0; i < 3000; i++) {
				const start = 2 + i * 2;
				const end = start + 1;
				expression = {
					type: "BinaryExpression",
					start: 0,
					end,
					operator: "+",
					left: expression,
					right: { type: "Identifier", start, end, name: "b" }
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
			const statement = { type: "ExpressionStatement", start: 0, end: 3 };
			const unknown = {
				...statement,
				expression: { type: "JSXElement", start: 0, end: 3 }
			};
			expect(() => new SyntaxTree().addEstree(unknown, "<a>")).toThrow(
				/Unknown node type JSXElement/
			);
			expectSameWrite(unknown, "<a>", true);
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
			const written = tree.add(NodeType.Identifier, 0, 1);
			const node = tree.addEstree({ ...statement, expression: written });
			expect(tree.field(0, Field.expression, node)).toBe(written);
			tree.release();
		});

		it("marks an import written with `assert`", () => {
			const node = {
				type: "ImportDeclaration",
				start: 0,
				end: 10,
				specifiers: [],
				source: { type: "Literal", start: 7, end: 10, value: "a", raw: "'a'" },
				attributes: Object.assign([], { [LEGACY_ASSERT_ATTRIBUTES]: true })
			};
			expectSameWrite(node, "");
			const tree = new SyntaxTree();
			expect(tree.legacyAssert(tree.addEstree(node))).toBe(true);
			tree.release();
		});
	});
});

describe("parseProgram", () => {
	const AUTO =
		"webpack-parser-auto-source-type-module-script-fallback-should-read-a-script-the-module-parse-fails";

	it("returns the program's node, read through A until the next parse", () => {
		const name =
			"parse-program-returns-the-program-s-node-read-through-a-until-the-next-parse";
		const program = /** @type {number} */ (parseProgram(js(name)));
		expect(A.type(program)).toBe(NodeType.Program);
		expect(A.children(program).map((node) => A.type(node))).toEqual([
			NodeType.VariableDeclaration,
			NodeType.ExpressionStatement
		]);
		const call = A.child(0, A.child(1, program));
		expect(A.source(call)).toBe("f(a)");
		expect(A.loc(call)).toEqual([1, 11, 1, 15]);
		const tree = /** @type {Tree} */ (parsedTree());
		expect(tree.estree(program)).toBe(toEstreeObject(program));
		expect(toEstreeObject(0)).toBeNull();
		parseProgram(js(`${name}-2`));
		expect(A.source(A.child(0, program))).toBe("g()");
	});

	it("builds one object per program and options, read after the next parse", () => {
		const program = parseProgram(
			js("parser-to-estree-object-reads-each-option-as-acorn-builds-a-module")
		);
		const located = toEstreeObject(program, { locations: true });
		expect(toEstreeObject(program, { locations: true })).toBe(located);
		expect(toEstreeObject(program, { ranges: true })).not.toBe(
			toEstreeObject(program)
		);
		parseProgram(NAME);
		expect(plain(located)).toMatchObject({
			body: [
				{},
				{ declarations: [{ id: { name: "c", loc: { start: { line: 2 } } } }] },
				{}
			]
		});
	});

	it("collects a build's comments, once where `auto` falls back to a script", () => {
		for (const [name, values] of /** @type {[string, string[]][]} */ ([
			[
				"parse-program-reads-a-build-s-options-estree-comments-auto-a-top-level-return",
				[" a "]
			],
			[AUTO, [" comment"]],
			// `<!--` read as operators leaves no script to turn into in place
			[`${AUTO}-2`, ["value"]],
			[`${AUTO}-4`, [" lead ", " comment"]]
		])) {
			/** @type {CollectedComment[]} */
			const comments = [];
			/** @type {CollectedComment[]} */
			const reported = [];
			/** @type {Token[]} */
			const tokens = [];
			parseProgram(js(name), 0, { sourceType: "auto", comments });
			parseProgram(js(name), 0, {
				sourceType: "auto",
				onComment: reported,
				onToken: tokens
			});
			expect(comments.map((comment) => comment.value)).toEqual(values);
			expect(reported.map((comment) => comment.value)).toEqual(values);
			const starts = tokens.map((token) => token.start);
			expect(starts).toEqual([...new Set(starts)]);
		}
		expect(() =>
			parseProgram(js(AUTO), 0, { sourceType: "auto", scopes: true })
		).not.toThrow();
	});

	it("throws the module parse's error where a callback was told of what `auto` read", () => {
		// no retry could take back a token or a comment already reported
		for (const name of [
			"onComment",
			"onToken",
			"onTokenRead",
			"onInsertedSemicolon",
			"onTrailingComma"
		]) {
			const callback = jest.fn();
			expect(() =>
				parseProgram(js(`${AUTO}-4`), 0, {
					sourceType: "auto",
					[name]: callback
				})
			).toThrow("Unexpected token (1:26)");
			if (name === "onComment") expect(callback).toHaveBeenCalledTimes(1);
		}
		const parseError = jest.fn();
		expect(
			parseProgram(js(AUTO), 0, { sourceType: "auto", parseError })
		).toBeUndefined();
		expect(parseError).toHaveBeenCalledTimes(1);
	});

	it("rethrows what a callback throws, a syntax error included, and reads no further", () => {
		/**
		 * @param {Error} error what to throw
		 * @returns {jest.Mock<void, []>} a callback throwing it
		 */
		const throwing = (error) =>
			jest.fn(() => {
				throw error;
			});
		for (const error of [new SyntaxError("thrown"), new TypeError("thrown")]) {
			const onToken = throwing(error);
			expect(() =>
				parseProgram(NAME, 0, { sourceType: "auto", onComment: [], onToken })
			).toThrow(error);
			const onTokenRead = throwing(error);
			expect(() =>
				parseProgram(NAME, 0, { sourceType: "auto", onTokenRead })
			).toThrow(error);
			expect(onTokenRead).toHaveBeenCalledTimes(1);
			const parseError = throwing(error);
			expect(() => parseProgram(NAME, 0, { parseError })).not.toThrow();
			expect(() => parseProgram(REDECLARED, 0, { parseError })).toThrow(error);
		}
	});

	it("throws the first error without a callback, and none past an allowed one", () => {
		const phase = js(
			"parse-program-reads-a-build-s-options-estree-comments-auto-a-top-level-return-3"
		);
		const topReturn = js(
			"parser-parses-like-acorn-for-every-program-as-script-latest-111"
		);
		expect(() => parseProgram(REDECLARED)).toThrow(
			"Identifier 'a' has already been declared (1:11)"
		);
		expect(() => parseProgram(phase, 0, { importPhases: false })).toThrow(
			SyntaxError
		);
		expect(() => parseProgram(phase)).not.toThrow();
		expect(() => parseProgram(topReturn, 0, { sourceType: "script" })).toThrow(
			"'return' outside of function"
		);
		expect(() =>
			parseProgram(topReturn, 0, {
				sourceType: "script",
				allowReturnOutsideFunction: true
			})
		).not.toThrow();
	});

	it("refuses a parse or a walk started inside a parse or a walk", () => {
		/** @type {string[]} */
		const codes = [];
		expect(() =>
			parseProgram(REDECLARED, 0, {
				parseError: (input, code) => {
					codes.push(code);
					parseProgram(NAME);
				}
			})
		).toThrow("parseProgram() is running");
		expect(codes).toEqual(["var-redeclaration"]);
		for (const [message, visit] of /** @type {[string, () => void][]} */ ([
			[
				"a visitor cannot start another JavaScript walk",
				walkNames(NAME, () => {})
			],
			[
				"a visitor cannot start another JavaScript parse",
				() => {
					parseProgram(OTHER_NAME);
				}
			],
			[
				"a visitor cannot swap the tree it walks",
				() => {
					readParsedTree(new SyntaxTree(), "");
				}
			]
		])) {
			expect(walkNames(NAME, visit)).toThrow(message);
		}
	});

	it("leaves the parsed tree to a SourceProcessor run, and refuses one inside it", () => {
		const name =
			"parse-program-leaves-the-parsed-tree-to-a-source-processor-run-and-refuses-one";
		parseProgram(NAME);
		/** @type {jest.Mock<void, [], void>} */
		const visit = jest.fn(() => {
			expect(() => parseProgram(OTHER_NAME)).toThrow(/process\(\) is running/);
		});
		walkNames(js(name), visit)();
		expect(visit).toHaveBeenCalledTimes(2);
		const program = /** @type {number} */ (parseProgram(js(`${name}-2`)));
		expect(A.source(program)).toBe("z");
	});

	it("logs the scope of a block holding an import", () => {
		const scopes = new ScopeLog();
		parseProgram(
			js(
				"parser-paths-only-the-tree-s-own-syntax-reaches-logs-the-scope-of-a-block-holding-an-import"
			),
			0,
			{ allowImportExportEverywhere: true, scopes }
		);
		expect(scopes.scopeCount).toBe(1);
		parseProgram(
			js(
				"scope-analyzer-scopes-a-block-only-when-it-declares-something-scopes-a-block"
			),
			0,
			{ scopes }
		);
		expect(scopes.scopeCount).toBe(0);
	});

	it("reads a node through a path as the CSS and HTML paths read theirs", () => {
		/** @type {Record<string, TreeValue | JsonValue | undefined | (TreeValue | JsonValue | undefined)[]>} */
		const read = {};
		/** @type {InstanceType<typeof import("../../../lib/javascript/syntax").SourceProcessor<string>>} */
		const processor = new SourceProcessor();
		processor
			.use({
				[NodeType.Program]: (at) => {
					read.program = [
						at.parent,
						at.childCount(),
						at.type(at.child(1)),
						at.child(9),
						at.textOf(Part.sourceType)
					];
					read.children = at.children().map((child) => at.type(child));
				},
				[NodeType.ImportDeclaration]: (at) => {
					read.importSource = at.value(at.field(0, Field.source));
					read.specifiers = at.fieldCount(Field.specifiers);
					read.withoutPart = [
						at.rangeOf(Part.raw),
						at.startOf(Part.raw),
						at.endOf(Part.raw)
					];
				},
				[NodeType.MemberExpression]: (at) => {
					read.member = [
						at.flag(Flag.computed),
						at.flag(Flag.optional),
						at.within(NodeType.ForOfStatement),
						at.within(NodeType.FunctionDeclaration),
						at.type(at.parent === null ? 0 : at.parent)
					];
				},
				[NodeType.FunctionDeclaration]: (at) => {
					read.functionAt = [at.range(), at.start(), at.end(), at.loc()];
					read.functionName = at.name(at.field(0, Field.id));
					read.functionWithout = [at.name(), at.value()];
					read.param = at.type(at.fieldNamed(Field.params, "z"));
					read.noParam = at.fieldNamed(Field.params, "w");
					read.between = at.source(at.start(), at.start() + 8);
				},
				[NodeType.Identifier]: (at) => {
					if (at.name() === "z") read.state = at.state;
				}
			})
			.process(
				js(
					"javascript-source-processor-reads-a-node-as-the-css-and-html-paths-read-theirs"
				),
				{ state: "run" }
			);
		expect(read).toEqual({
			program: [null, 3, NodeType.LabeledStatement, 0, "module"],
			children: [
				NodeType.ImportDeclaration,
				NodeType.LabeledStatement,
				NodeType.FunctionDeclaration
			],
			importSource: "y",
			specifiers: 1,
			withoutPart: [null, -1, -1],
			member: [true, true, true, false, NodeType.ChainExpression],
			functionAt: [[53, 93], 53, 93, [3, 0, 3, 40]],
			functionName: "f",
			functionWithout: ["", ""],
			param: NodeType.Identifier,
			noParam: 0,
			between: "function",
			state: "run"
		});
	});

	it("edits through a path only during a walk, with the values JSON can't write", () => {
		// The JavaScript path is held to the members every editing path shares.
		/** @type {import("../../../lib/util/SourceProcessor").NodePathEdits<number, TreeValue>} */
		const path = A;
		parseProgram(NAME);
		expect(() => path.setName("b", 1)).toThrow(
			"javascript syntax: path.setName() edits only a tree a SourceProcessor run walks"
		);
		const template =
			"java-script-node-path-edits-set-value-should-write-a-template-element-s-text";
		for (const [
			name,
			value,
			expected
		] of /** @type {[string, TreeValue, string | Error][]} */ ([
			[template, { raw: "\\n", cooked: "\n" }, "`\\n${b}\\n`;"],
			[
				template,
				{ raw: "\\n", cooked: "x" },
				new Error('"\\\\n" cooks to "\\n"')
			],
			[
				template,
				{ raw: "\\u", cooked: null },
				new Error('"\\\\u" is no template text')
			],
			[
				"java-script-node-path-edits-set-value-should-refuse-a-value-no-literal-holds-2",
				Number.NaN,
				new Error("a Literal holds no NaN")
			]
		])) {
			const print = () =>
				new SourceProcessor()
					.use([NodeType.TemplateElement, NodeType.Literal], (at) => {
						at.setValue(value);
						expect(at.value()).toEqual(value);
					})
					.process(js(name), { mode: "minify", format: { ecma: 2020 } }).code;
			if (expected instanceof Error) {
				expect(print).toThrow(expected.message);
			} else {
				expect(print()).toBe(expected);
			}
		}
	});

	it("reads a message alone as the error its position cannot tell apart", () => {
		expect(parseErrorCode("Invalid number (1:0)")).toBe(
			"invalid-or-missing-exponent"
		);
		expect(parseErrorCode("Invalid number (1:0)", "010", 0)).toBe(
			"strict-octal-literal"
		);
	});
});

describe("literal checks", () => {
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
		expect(parser.hasOctalEscape(raw)).toBe(expected);
	});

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
			[TWO_LINES, "", 2018, "Unterminated regular expression"]
		])
	)("holds /%s/%s at %s to the spec", (pattern, flags, ecmaVersion, error) => {
		const validate = () => validateRegExpLiteral(pattern, flags, ecmaVersion);
		if (error === undefined) expect(validate).not.toThrow();
		else expect(validate).toThrow(error);
	});
});

describe("fromEstreeObject", () => {
	/** @typedef {(program: EstreeNode) => void} Edit changes a program's objects */

	/**
	 * @param {AstValue} fields what a script's object holds beside its type
	 * @returns {Program} the script
	 */
	const scriptOf = (fields) =>
		/** @type {Program} */ (
			Object.assign({ type: "Program", sourceType: "script" }, fields)
		);

	it.each([
		["the input", { value: "ab", start: 0, end: 4 }, '"ab";', '"ab"'],
		["a string", { value: "ab" }, "", '"ab"'],
		["a number", { value: 3 }, "", "3"],
		[
			"a pattern",
			{ value: null, regex: { pattern: "a", flags: "g" } },
			"",
			"/a/g"
		],
		["a bigint", { value: BigInt(5), bigint: "5" }, "", "5n"]
	])("reads a literal's missing `raw` off %s", (_name, literal, input, raw) => {
		const whole = { start: 0, end: input.length };
		const program = scriptOf({
			...whole,
			body: [
				{
					type: "ExpressionStatement",
					...whole,
					expression: { type: "Literal", start: 0, end: 0, ...literal }
				}
			]
		});
		expect(toEstreeObject(fromEstreeObject(program, input))).toMatchObject({
			body: [{ expression: { raw } }]
		});
	});

	it("takes the offsets `start` and `end` leave off from `range`, and 0 without either", () => {
		expect(
			A.range(
				fromEstreeObject(scriptOf({ start: 0, range: [0, 2], body: [] }), "  ")
			)
		).toEqual([0, 2]);
		const node = fromEstreeObject(
			scriptOf({
				range: [0, 4],
				body: [
					{
						type: "ExpressionStatement",
						range: [1, 3],
						expression: { type: "Identifier", name: "a" }
					}
				]
			}),
			" a; "
		);
		const statement = A.child(0, node);
		expect(
			[node, statement, A.child(0, statement)].map((id) => A.range(id))
		).toEqual([
			[0, 4],
			[1, 3],
			[0, 0]
		]);
	});

	it("hands its tree back on the next parse", () => {
		fromEstreeObject(scriptOf({ start: 0, end: 0, body: [] }), "");
		const release = jest.spyOn(SyntaxTree.prototype, "release");
		try {
			parseProgram(NAME);
			expect(release).toHaveBeenCalledTimes(1);
		} finally {
			release.mockRestore();
		}
	});

	describe("syntaxTreeOfEstree", () => {
		/**
		 * @param {EstreeNode} expression a node
		 * @param {(argument: EstreeNode) => EstreeNode} wrap makes the node around it
		 * @returns {EstreeNode} it nested deeper than the compiled writer recurses
		 */
		const nested = (expression, wrap) => {
			for (let level = 0; level < 1500; level++) expression = wrap(expression);
			return expression;
		};

		/**
		 * @param {EstreeNode} root a node
		 * @returns {ReturnType<typeof parser.syntaxTreeOfEstree>} the tree written of it
		 */
		const treeOf = (root) =>
			parser.syntaxTreeOfEstree(
				/** @type {Program} */ (/** @type {AstValue} */ (root)),
				""
			);

		it("serves each node's object until the tree is released", () => {
			const source = js(
				"a-syntax-tree-written-from-es-tree-objects-serves-each-node-s-object-until-the"
			);
			const program = /** @type {Program} */ (
				acorn.parse(source, { ecmaVersion: "latest", ranges: true })
			);
			const [{ expression: call }] =
				/** @type {import("estree").ExpressionStatement[]} */ (program.body);
			const { tree, program: node } = parser.syntaxTreeOfEstree(
				program,
				source
			);
			expect(tree.estree(node)).toBe(program);
			expect(tree.lazyEstree(node)).toBe(program);
			const id = tree.nodeOf(call);
			expect(id).not.toBe(0);
			expect(tree.estree(id)).toBe(call);
			tree.release();
			expect(tree.nodeOf(call)).toBe(0);
		});

		it("writes a subtree nested deeper than the compiled writer recurses", () => {
			/** @type {Identifier} */
			const deepest = { type: "Identifier", name: "x", range: [0, 1] };
			const { tree } = treeOf({
				type: "ExpressionStatement",
				expression: nested(
					/** @type {EstreeNode} */ (/** @type {AstValue} */ (deepest)),
					(element) => ({
						type: "ArrayExpression",
						elements: [element],
						range: [0, 1]
					})
				),
				range: [0, 1]
			});
			const id = tree.nodeOf(deepest);
			expect(id).not.toBe(0);
			expect(tree.estree(id)).toBe(deepest);
			tree.release();
		});

		it("skips a node type it has no layout for in a deep subtree", () => {
			const expression = nested(
				{ type: "JSXElement", range: [0, 1] },
				(argument) => ({
					type: "UnaryExpression",
					operator: "!",
					prefix: true,
					argument,
					range: [0, 1]
				})
			);
			const { tree, program } = treeOf({
				type: "ExpressionStatement",
				expression,
				range: [0, 1]
			});
			expect(program).not.toBe(0);
			tree.release();
			// without skipping, the type the tree lacks is an error
			expect(() => new SyntaxTree().addEstree(expression, "", false)).toThrow(
				"Unknown node type JSXElement"
			);
		});
	});

	describe("from the objects toEstreeObject built", () => {
		// a program and a function long enough for their objects to read lazily
		const input = js(
			"parser-from-the-objects-to-estree-object-built-a-program-and-a-function-read-lazily"
		);
		const OPTIONS = [undefined, { ranges: true, locations: true }];

		/**
		 * @param {AstValue} value an ESTree object or one of its fields
		 * @returns {AstValue} a copy in plain objects and arrays
		 */
		const copyOf = (value) => {
			if (value === null || typeof value !== "object") return value;
			if (value instanceof RegExp) return value;
			if (Array.isArray(value)) return value.map(copyOf);
			const node = /** @type {AstNode} */ (value);
			/** @type {AstNode} */
			const copy = {};
			for (const key in node) copy[key] = copyOf(node[key]);
			return copy;
		};

		/**
		 * @param {Program} program a program's objects
		 * @param {string=} source what they were read from
		 * @returns {string} the tree written from them, as its objects' JSON
		 */
		const written = (program, source = input) =>
			JSON.stringify(
				plain(
					toEstreeObject(fromEstreeObject(program, source), { ranges: true })
				)
			);

		/**
		 * @param {Program} program a program's objects
		 * @param {string=} source what they were read from
		 * @returns {string} the tree written from a plain copy of them
		 */
		const expectedOf = (program, source) =>
			written(
				/** @type {Program} */ (
					/** @type {AstValue} */ (copyOf(/** @type {AstValue} */ (program)))
				),
				source
			);

		/**
		 * @param {Edit} edit what to change
		 * @param {import("../../../lib/javascript/syntax-parser").EstreeObjectOptions=} options what the objects hold
		 * @returns {Program} the program's objects, changed
		 */
		const edited = (edit, options) => {
			const program = /** @type {Program} */ (
				toEstreeObject(parseProgram(input), options)
			);
			edit(/** @type {EstreeNode} */ (/** @type {AstValue} */ (program)));
			return program;
		};

		/**
		 * @param {EstreeNode} program the program's object
		 * @returns {EstreeNode} the function declaration it exports
		 */
		const functionOf = (program) =>
			/** @type {EstreeNode} */ (
				/** @type {EstreeNode[]} */ (program.body)[1].declaration
			);

		/**
		 * @param {string} field a field of a node
		 * @returns {Edit} redefines it as an own accessor
		 */
		const redefine = (field) => (node) => {
			Object.defineProperty(node, field, {
				get: () => [],
				enumerable: true,
				configurable: true
			});
		};

		it.each(
			/** @type {[string, Edit][]} */ ([
				["nothing read", () => {}],
				["the function read", (program) => functionOf(program)],
				[
					"a field holding a node assigned",
					(program) => {
						const node = functionOf(program);
						node.body = {
							.../** @type {EstreeNode} */ (copyOf(node.body)),
							body: []
						};
					}
				],
				[
					"a field nothing read assigned",
					(program) => {
						functionOf(program).params = [];
					}
				],
				[
					"a flag changed",
					(program) => {
						functionOf(program).async = true;
					}
				],
				[
					"an offset changed",
					(program) => {
						const node = functionOf(program);
						node.start = /** @type {number} */ (node.start) + 1;
					}
				],
				[
					"a value changed",
					(program) => {
						program.sourceType = "script";
					}
				],
				[
					"a list read and grown",
					(program) => {
						/** @type {EstreeNode[]} */ (functionOf(program).params).push({
							type: "Identifier",
							start: 0,
							end: 1,
							name: "q"
						});
					}
				],
				[
					"a deep child changed",
					(program) => {
						const { body } = /** @type {EstreeNode} */ (
							functionOf(program).body
						);
						const list = /** @type {EstreeNode[]} */ (body);
						list[list.length - 1].type = "EmptyStatement";
					}
				],
				[
					"a field nothing read deleted",
					(program) => {
						delete functionOf(program).body;
					}
				],
				[
					"a field nothing read redefined",
					(program) => redefine("params")(functionOf(program))
				],
				[
					"a field nothing read redefined as a value",
					(program) => {
						Object.defineProperty(functionOf(program), "params", {
							value: [],
							writable: true,
							enumerable: true,
							configurable: true
						});
					}
				]
			])
		)("should write the tree its objects hold with %s", (_name, edit) => {
			for (const options of OPTIONS) {
				// written before anything else reads it, as a copy reads every field
				const program = edited(edit, options);
				const ours = written(program);
				const expected = expectedOf(edited(edit, options));
				expect(ours).toBe(expected);
				// and again once the tree they were read from was let go
				parseProgram(NAME);
				expect(written(program)).toBe(expected);
			}
		});

		it.each(
			/** @type {[string, Edit][]} */ ([
				["nothing done", () => {}],
				["its body read", (program) => program.body],
				[
					"its body assigned",
					(program) => {
						program.body = [];
					}
				],
				[
					"its body deleted",
					(program) => {
						delete program.body;
					}
				],
				["its body redefined", redefine("body")],
				[
					"a value changed",
					(program) => {
						program.sourceType = "script";
					}
				]
			])
		)(
			"should keep the parsed tree for a program with %s only where nothing changed",
			(name, edit) => {
				for (const options of OPTIONS) {
					const expected = expectedOf(edited(edit, options));
					const program = edited(edit, options);
					const tree = parsedTree();
					const ours = written(program);
					expect(parsedTree() === tree).toBe(name === "nothing done");
					expect(ours).toBe(expected);
				}
			}
		);

		it("should keep the legacy `assert` of an unread program", () => {
			const node = fromEstreeObject(
				edited(() => {}),
				input
			);
			expect(A._tree.legacyAssert(A.field(0, Field.body, node))).toBe(true);
		});

		it("should write the fields an older edition's objects leave out", () => {
			const source = js(
				"parser-from-the-objects-to-estree-object-built-should-write-the-fields-an-older-edition-s-objects-leave-out"
			);
			const program = /** @type {Program} */ (
				toEstreeObject(parseProgram(source, 0, { sourceType: "script" }), {
					ecmaVersion: 2015
				})
			);
			const ours = written(program, source);
			expect(ours).toBe(expectedOf(program, source));
		});
	});
});
