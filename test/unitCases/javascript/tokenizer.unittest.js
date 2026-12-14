"use strict";

const { fixture } = require("../../helpers/fixture");

// cspell:ignore dgimsuy

/** @typedef {typeof import("../../../lib/javascript/syntax-parser")} ParserExports */
/** @typedef {Partial<import("../../../lib/javascript/syntax-parser").Options>} PortOptions */
/** @typedef {import("../../../lib/javascript/syntax-parser").CollectedComment} CollectedComment */
/** @typedef {import("../../../lib/javascript/syntax-parser").Token} Token */
/** @typedef {import("../../../lib/javascript/syntax-tokenizer").Tokenizer} Tokenizer */
/** @typedef {(parser: Tokenizer) => void} ContextReader how a plugin's context reads its next token */
/** @typedef {import("../../helpers/javascriptParse").PlainData} PlainData */
/** @typedef {{ error: string, pos: number | undefined, loc: PlainData, raisedAt: number | undefined }} ErrorOutcome a thrown error as plain data */
/** @typedef {{ type: string, value: string, start: number, end: number }} CommentFields the fields acorn's and the lazy comments share */

const acorn = require("acorn");
const { parse, parseEstree, plain } = require("../../helpers/javascriptParse");
const {
	Parser,
	Position,
	TokContext,
	WebpackParser,
	nextLineBreak,
	parseErrorCode,
	tokTypes
} = require("../../../lib/javascript/syntax-parser");

/**
 * acorn's exports, whose classes have the shape of ours, which is what the port promises.
 * @typedef {typeof acorn & Pick<ParserExports, "Parser" | "TokContext" | "Position">} AcornExports
 */
const acornPort = /** @type {AcornExports} */ (acorn);

describe("WebpackParser", () => {
	describe("token context (finishToken exprAllowed)", () => {
		it("should keep a class context past a `?:` in its `extends`", () => {
			// acorn's colon hook pops the class context there and reads a regexp
			const source = fixture(
				"javascript",
				"parser-division-after-an-operand-a-class-with-a-conditional-in-extends"
			);
			const labels = [...Parser.tokenizer(source, { ecmaVersion: "latest" })]
				.map((token) => token.type.label)
				.filter((label) => label === "/" || label === "regexp");
			expect(labels).toEqual(["/", "/", "/", "/", "/", "/", "regexp"]);
		});

		it("should re-read a `/=` the tokenizer took for division as a regexp", () => {
			// `await` and a block's `}` leave the tokenizer guessing division, but
			// an expression belongs there, so the spec reads a regexp (acorn throws)
			const sources = [
				fixture(
					"javascript",
					"webpack-parser-token-context-finish-token-expr-allowed-should-re-read-a-the"
				),
				fixture(
					"javascript",
					"webpack-parser-token-context-finish-token-expr-allowed-should-re-read-a-the-2"
				),
				fixture(
					"javascript",
					"webpack-parser-token-context-finish-token-expr-allowed-should-re-read-a-the-3"
				)
			];
			for (const source of sources) {
				expect(() => acorn.parse(source, { ecmaVersion: "latest" })).toThrow(
					/Unexpected token/
				);
				for (const options of [{}, { locations: true }]) {
					expect(JSON.stringify(parse(source, options).ast)).toContain(
						'"pattern":"=a"'
					);
				}
			}
			expect(() =>
				parse(
					fixture(
						"javascript",
						"webpack-parser-token-context-finish-token-expr-allowed-should-re-read-a-the-4"
					)
				)
			).toThrow(/Unterminated regular expression \(1:5\)/);
			// a lone `/` there is re-read the same way, which acorn does too
			for (const source of [
				fixture(
					"javascript",
					"webpack-parser-token-context-finish-token-expr-allowed-should-re-read-a-the-5"
				),
				fixture(
					"javascript",
					"webpack-parser-token-context-finish-token-expr-allowed-should-re-read-a-the-6"
				),
				fixture(
					"javascript",
					"webpack-parser-token-context-finish-token-expr-allowed-should-re-read-a-the-7"
				)
			]) {
				for (const options of [{}, { locations: true }]) {
					expect(JSON.stringify(parse(source, options).ast)).toContain(
						'"pattern":"a"'
					);
				}
			}
		});
	});

	describe("tokenizer cold paths (ported from acorn)", () => {
		/**
		 * @param {string} code source
		 * @param {import("../../helpers/javascriptParse").EstreeParseOptions=} options extra parse options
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

		it("should read radix integers and bigints", () => {
			expect(
				literal(
					fixture(
						"javascript",
						"webpack-parser-tokenizer-cold-paths-ported-from-acorn-should-read-radix-integers"
					)
				).value
			).toBe(255);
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
						"webpack-parser-tokenizer-cold-paths-ported-from-acorn-should-read-radix-integers-2"
					)
				).value
			).toBe(10);
			expect(
				literal(
					fixture(
						"javascript",
						"webpack-parser-tokenizer-cold-paths-ported-from-acorn-should-read-radix-integers-3"
					)
				).value
			).toBe(BigInt(31));
			expect(
				typeof literal(
					fixture(
						"javascript",
						"webpack-parser-tokenizer-cold-paths-ported-from-acorn-should-read-radix-integers-4"
					)
				).value
			).toBe("bigint");
		});
	});
});

/**
 * @param {ThrownValue} err what a tokenizer threw
 * @returns {ErrorOutcome} its message and where it was raised, as plain data
 */
const errorOutcome = (err) => {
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
};

/**
 * Every token and comment a tokenizer reads from a source, or the error it
 * threw with where it was raised.
 * @param {typeof Parser} parser the parser class whose tokenizer to run
 * @param {string} source the program text
 * @param {PortOptions} options tokenizer options
 * @returns {PlainData | ErrorOutcome} the outcome as plain data
 */
const tokenized = (parser, source, options) => {
	/** @type {CollectedComment[]} */
	const comments = [];
	/** @type {Token[]} */
	const tokens = [];
	try {
		for (const token of parser.tokenizer(source, {
			...options,
			onComment: comments
		})) {
			tokens.push(token);
		}
		return plain({ tokens, comments });
	} catch (err) {
		return errorOutcome(err);
	}
};

/**
 * The tokens a full parse reports through `onToken`, where the parser rather
 * than the tokenizer's guess decides some contexts, or the error it threw.
 * @param {string} source the program text
 * @param {PortOptions} options parse options
 * @returns {PlainData | ErrorOutcome} the outcome as plain data
 */
const parsedTokens = (source, options) => {
	/** @type {import("../../../lib/javascript/syntax-parser").Token[]} */
	const tokens = [];
	try {
		parseEstree(
			source,
			/** @type {import("../../helpers/javascriptParse").EstreeParseOptions} */ ({
				...options,
				onToken: tokens
			})
		);
		return plain(tokens);
	} catch (err) {
		return errorOutcome(err);
	}
};

/**
 * The tokens acorn's full parse reports through `onToken`, or the error it threw.
 * @param {string} source the program text
 * @param {PortOptions} options parse options
 * @returns {PlainData | ErrorOutcome} the outcome as plain data
 */
const acornTokens = (source, options) => {
	/** @type {acorn.Token[]} */
	const tokens = [];
	try {
		acorn.parse(
			source,
			/** @type {acorn.Options} */ ({
				...options,
				onToken: tokens
			})
		);
		return plain(tokens);
	} catch (err) {
		return errorOutcome(err);
	}
};

/**
 * @param {CommentFields[]} comments collected comments
 * @returns {CommentFields[]} the fields acorn's and the lazy comments share
 */
const commentFields = (comments) =>
	comments.map((comment) => {
		const { type, value, start, end } = comment;
		return { type, value, start, end };
	});

/**
 * The tokens and comments webpack's parser reads on its own paths: comments
 * collected lazily as a build does, or not collected at all, so the owned
 * comment skipping runs instead of acorn's.
 * @param {string} source the program text
 * @param {PortOptions} options tokenizer options
 * @param {boolean} collect whether to collect comments lazily
 * @returns {PlainData | ErrorOutcome} the outcome as plain data
 */
const tokenizedByWebpack = (source, options, collect) => {
	/** @type {CollectedComment[]} */
	const comments = [];
	/** @type {Token[]} */
	const tokens = [];
	try {
		for (const token of WebpackParser.tokenizer(
			source,
			/** @type {PortOptions} */ ({
				...options,
				lazyComments: collect ? comments : undefined
			})
		)) {
			tokens.push(token);
		}
		return plain({ tokens, comments: collect ? commentFields(comments) : [] });
	} catch (err) {
		return errorOutcome(err);
	}
};

/**
 * @param {string} source the program text
 * @param {PortOptions=} options tokenizer options
 * @returns {string[]} the label of each token before eof
 */
const labels = (source, options = { ecmaVersion: "latest" }) =>
	Array.from(Parser.tokenizer(source, options), (token) => token.type.label);

/** @type {[string, PortOptions][]} */
const TOKENIZER_OPTION_SETS = [
	["es3", { ecmaVersion: 3 }],
	["es5", { ecmaVersion: 5 }],
	["es2015 with locations", { ecmaVersion: 6, locations: true }],
	["es2016", { ecmaVersion: 7 }],
	["es2018", { ecmaVersion: 9 }],
	["es2019 with ranges", { ecmaVersion: 10, ranges: true }],
	["es2020", { ecmaVersion: 11 }],
	["es2021", { ecmaVersion: 12 }],
	["es2022", { ecmaVersion: 13 }],
	[
		"latest with locations, ranges and a source file",
		{
			ecmaVersion: "latest",
			locations: true,
			ranges: true,
			sourceFile: "input.js"
		}
	],
	["latest module", { ecmaVersion: "latest", sourceType: "module" }],
	["latest without hashbang", { ecmaVersion: "latest", allowHashBang: false }]
];

// template sources spell `${` as text on purpose
/* eslint-disable no-template-curly-in-string */
/**
 * Sources by what they exercise, each tokenized under every option set: the
 * option sets cross the ecmaVersion gates (`**`, `?.`, `??=`, bigint,
 * separators, private names, template escapes, regexp flags) and the
 * locations/ranges bookkeeping.
 * @type {Record<string, string[]>}
 */
const TOKENIZER_SOURCES = {
	punctuators: [
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-punctuators-under-every-option-set"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-punctuators-under-every-option-set-2"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-punctuators-under-every-option-set-3"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-punctuators-under-every-option-set-4"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-punctuators-under-every-option-set-5"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-punctuators-under-every-option-set-6"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-punctuators-under-every-option-set-7"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-punctuators-under-every-option-set-8"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-punctuators-under-every-option-set-11"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-punctuators-under-every-option-set-9"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-punctuators-under-every-option-set-12"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-punctuators-under-every-option-set-13"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-punctuators-under-every-option-set-10"
		)
	],
	numbers: [
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-numbers-under-every-option-set"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-numbers-under-every-option-set-2"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-numbers-under-every-option-set-3"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-numbers-under-every-option-set-4"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-numbers-under-every-option-set-22"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-numbers-under-every-option-set-5"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-numbers-under-every-option-set-6"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-numbers-under-every-option-set-23"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-numbers-under-every-option-set-7"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-numbers-under-every-option-set-8"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-numbers-under-every-option-set-9"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-numbers-under-every-option-set-10"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-numbers-under-every-option-set-24"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-numbers-under-every-option-set-11"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-numbers-under-every-option-set-12"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-numbers-under-every-option-set-13"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-numbers-under-every-option-set-14"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-numbers-under-every-option-set-15"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-numbers-under-every-option-set-16"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-numbers-under-every-option-set-17"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-numbers-under-every-option-set-18"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-numbers-under-every-option-set-19"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-numbers-under-every-option-set-20"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-numbers-under-every-option-set-21"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-numbers-under-every-option-set-25"
		)
	],
	strings: [
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-strings-under-every-option-set"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-strings-under-every-option-set-2"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-strings-under-every-option-set-3"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-strings-under-every-option-set-4"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-strings-under-every-option-set-5"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-strings-under-every-option-set-6"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-strings-under-every-option-set-7"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-strings-under-every-option-set-8"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-strings-under-every-option-set-9"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-strings-under-every-option-set-10"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-strings-under-every-option-set-11"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-strings-under-every-option-set-12"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-strings-under-every-option-set-13"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-strings-under-every-option-set-14"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-strings-under-every-option-set-15"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-strings-under-every-option-set-16"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-strings-under-every-option-set-17"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-strings-under-every-option-set-18"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-strings-under-every-option-set-19"
		)
	],
	templates: [
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-templates-under-every-option-set"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-templates-under-every-option-set-2"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-templates-under-every-option-set-3"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-templates-under-every-option-set-4"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-templates-under-every-option-set-5"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-templates-under-every-option-set-6"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-templates-under-every-option-set-7"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-templates-under-every-option-set-8"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-templates-under-every-option-set-9"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-templates-under-every-option-set-10"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-templates-under-every-option-set-11"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-templates-under-every-option-set-12"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-templates-under-every-option-set-13"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-templates-under-every-option-set-14"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-templates-under-every-option-set-15"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-templates-under-every-option-set-16"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-templates-under-every-option-set-17"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-templates-under-every-option-set-18"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-templates-under-every-option-set-19"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-templates-under-every-option-set-21"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-templates-under-every-option-set-20"
		)
	],
	regexps: [
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-regexps-under-every-option-set"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-regexps-under-every-option-set-2"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-regexps-under-every-option-set-3"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-regexps-under-every-option-set-4"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-regexps-under-every-option-set-5"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-regexps-under-every-option-set-6"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-regexps-under-every-option-set-7"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-regexps-under-every-option-set-8"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-regexps-under-every-option-set-9"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-regexps-under-every-option-set-10"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-regexps-under-every-option-set-18"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-regexps-under-every-option-set-11"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-regexps-under-every-option-set-12"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-regexps-under-every-option-set-13"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-regexps-under-every-option-set-14"
		),
		fixture(
			"javascript",
			"acorn-corpus-the-parser-a-build-runs-builds-acorn-s-tree-as-acorn-s-own-suite-15"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-regexps-under-every-option-set-15"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-regexps-under-every-option-set-16"
		),
		// syntax V8 builds whatever the edition, which acorn gates on ES2018
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-regexps-under-every-option-set-17"
		)
	],
	"comments and whitespace": [
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-comments-and-whitespace-under-every"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-comments-and-whitespace-under-every-2"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-comments-and-whitespace-under-every-3"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-comments-and-whitespace-under-every-4"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-comments-and-whitespace-under-every-5"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-comments-and-whitespace-under-every-6"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-comments-and-whitespace-under-every-7"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-comments-and-whitespace-under-every-8"
		),
		fixture(
			"javascript",
			"parser-parses-like-acorn-for-every-program-as-script-latest-150"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-comments-and-whitespace-under-every-9"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-comments-and-whitespace-under-every-10"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-comments-and-whitespace-under-every-13"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-comments-and-whitespace-under-every-11"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-comments-and-whitespace-under-every-14"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-comments-and-whitespace-under-every-12"
		)
	],
	identifiers: [
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-identifiers-under-every-option-set"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-identifiers-under-every-option-set-2"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-identifiers-under-every-option-set-3"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-identifiers-under-every-option-set-4"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-identifiers-under-every-option-set-5"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-identifiers-under-every-option-set-6"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-identifiers-under-every-option-set-7"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-identifiers-under-every-option-set-16"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-identifiers-under-every-option-set-8"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-identifiers-under-every-option-set-9"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-identifiers-under-every-option-set-10"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-identifiers-under-every-option-set-11"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-identifiers-under-every-option-set-12"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-identifiers-under-every-option-set-13"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-identifiers-under-every-option-set-19"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-identifiers-under-every-option-set-20"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-identifiers-under-every-option-set-21"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-identifiers-under-every-option-set-17"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-identifiers-under-every-option-set-14"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-identifiers-under-every-option-set-18"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-identifiers-under-every-option-set-15"
		),
		// words past the 12 chars WORD_CACHE holds, which `readWord` hands on
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-identifiers-under-every-option-set-22"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-identifiers-under-every-option-set-23"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-identifiers-under-every-option-set-24"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-identifiers-under-every-option-set-25"
		)
	],
	keywords: [
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-keywords-under-every-option-set"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-keywords-under-every-option-set-2"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-keywords-under-every-option-set-3"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-keywords-under-every-option-set-4"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-keywords-under-every-option-set-5"
		)
	],
	// where `/` is a regexp or a division depends on the tokenizer's context
	contexts: [
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-contexts-under-every-option-set"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-contexts-under-every-option-set-2"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-contexts-under-every-option-set-3"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-contexts-under-every-option-set-4"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-contexts-under-every-option-set-5"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-contexts-under-every-option-set-6"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-contexts-under-every-option-set-7"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-contexts-under-every-option-set-8"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-contexts-under-every-option-set-9"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-contexts-under-every-option-set-10"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-contexts-under-every-option-set-11"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-contexts-under-every-option-set-12"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-contexts-under-every-option-set-13"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-contexts-under-every-option-set-14"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-contexts-under-every-option-set-15"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-contexts-under-every-option-set-16"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-contexts-under-every-option-set-17"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-contexts-under-every-option-set-18"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-contexts-under-every-option-set-19"
		),
		// a keyword property name pushes a function context its colon pops
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-contexts-under-every-option-set-20"
		),
		// `yield` in a generator is an operator, so a regexp follows it
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-contexts-under-every-option-set-21"
		),
		fixture(
			"javascript",
			"parser-tokenizer-tokenizes-like-acorn-for-contexts-under-every-option-set-22"
		)
	]
};
/* eslint-enable no-template-curly-in-string */

describe("Parser.tokenizer", () => {
	describe("tokenizes like acorn", () => {
		for (const [group, sources] of Object.entries(TOKENIZER_SOURCES)) {
			it(`for ${group} under every option set`, () => {
				/** @type {{ parser: string, source: string, options: string, ours: PlainData | ErrorOutcome, theirs: PlainData | ErrorOutcome }[]} */
				const differences = [];
				for (const source of sources) {
					for (const [name, options] of TOKENIZER_OPTION_SETS) {
						const theirs = tokenized(acornPort.Parser, source, options);
						const ours = tokenized(Parser, source, options);
						if (JSON.stringify(ours) !== JSON.stringify(theirs)) {
							differences.push({
								parser: "Parser",
								source,
								options: name,
								ours,
								theirs
							});
						}
						// webpack's tokens hold offsets alone, so only the sets
						// without ranges and locations can compare
						if (options.locations || options.ranges) continue;
						const expected =
							/** @type {{ tokens?: PlainData[], comments: CommentFields[] }} */ (
								theirs
							);
						for (const [
							variant,
							collect
						] of /** @type {[string, boolean][]} */ ([
							["comments collected", true],
							["comments skipped", false]
						])) {
							const ours = tokenizedByWebpack(source, options, collect);
							const wanted = expected.tokens
								? {
										tokens: expected.tokens,
										comments: collect ? commentFields(expected.comments) : []
									}
								: expected;
							if (JSON.stringify(ours) !== JSON.stringify(wanted)) {
								differences.push({
									parser: `WebpackParser, ${variant}`,
									source,
									options: name,
									ours,
									theirs: wanted
								});
							}
						}
					}
				}
				expect(differences).toEqual([]);
			});
		}
	});

	describe("parser-decided contexts", () => {
		it("should report the same tokens as acorn when the parser overrides a context", () => {
			const sources = [
				fixture(
					"javascript",
					"parser-tokenizer-parser-decided-contexts-should-report-the-same-tokens-as-acorn-3"
				),
				fixture(
					"javascript",
					"parser-tokenizer-parser-decided-contexts-should-report-the-same-tokens-as-acorn-4"
				)
			];
			/** @type {{ source: string, options: PortOptions, ours: PlainData | ErrorOutcome, theirs: PlainData | ErrorOutcome }[]} */
			const differences = [];
			for (const source of sources) {
				for (const options of /** @type {PortOptions[]} */ ([
					{ ecmaVersion: "latest", locations: true, ranges: true },
					{ ecmaVersion: 8 }
				])) {
					const theirs = acornTokens(source, options);
					const ours = parsedTokens(source, options);
					if (JSON.stringify(ours) !== JSON.stringify(theirs)) {
						differences.push({ source, options, ours, theirs });
					}
				}
			}
			expect(differences).toEqual([]);
			// the override is what turns the `/` after `{}` into a division
			const tokens = /** @type {{ type: { label: string } }[]} */ (
				parsedTokens(
					fixture(
						"javascript",
						"parser-tokenizer-parser-decided-contexts-should-report-the-same-tokens-as-acorn-5"
					),
					{ ecmaVersion: "latest" }
				)
			);
			expect(tokens.map((token) => token.type.label)).toEqual([
				"name",
				"=",
				"name",
				"?",
				"name",
				":",
				"{",
				"}",
				"/",
				"num",
				"eof"
			]);
		});

		it("should read division after an async function expression", () => {
			const source = fixture(
				"javascript",
				"parser-tokenizer-parser-decided-contexts-should-report-the-same-tokens-as-acorn"
			);
			expect(() => new (require("vm").Script)(source)).not.toThrow();
			expect(parsedTokens(source, { ecmaVersion: "latest" })).toEqual(
				acornTokens(source, { ecmaVersion: "latest" })
			);
			const tokens = /** @type {{ type: { label: string } }[]} */ (
				parsedTokens(source, { ecmaVersion: "latest" })
			);
			expect(tokens.map((token) => token.type.label)).toEqual([
				"name",
				"=",
				"name",
				"function",
				"(",
				")",
				"{",
				"}",
				"/",
				"num",
				";",
				"name",
				"function",
				"name",
				"(",
				")",
				"{",
				"}",
				"regexp",
				"eof"
			]);
		});

		it("should read a division after a conditional's function expression, unlike acorn", () => {
			// acorn reads `function () {}` after a statement-level `:` as a
			// declaration and the `/` after it as a regexp; the parser knows better
			const source = fixture(
				"javascript",
				"parser-tokenizer-parser-decided-contexts-should-report-the-same-tokens-as-acorn-2"
			);
			expect(() => new (require("vm").Script)(source)).not.toThrow();
			expect(() =>
				acorn.Parser.parse(source, { ecmaVersion: "latest" })
			).toThrow(/Unterminated regular expression/);
			const tokens = /** @type {{ type: { label: string } }[]} */ (
				parsedTokens(source, { ecmaVersion: "latest" })
			);
			expect(tokens.map((token) => token.type.label)).toEqual([
				"name",
				"=",
				"name",
				"?",
				"name",
				":",
				"{",
				"}",
				"/",
				"num",
				";",
				"name",
				"=",
				"name",
				"?",
				"name",
				":",
				"function",
				"(",
				")",
				"{",
				"}",
				"/",
				"num",
				"eof"
			]);
		});

		it("should read a regexp after `yield` in a generator method", () => {
			// a deliberate divergence, documented on `inGeneratorContext`: acorn
			// looks for a generator `function` context, which a method's `*` never
			// pushes, so it reads a division here and rejects the program
			const source = fixture(
				"javascript",
				"parser-tokenizer-parser-decided-contexts-should-read-a-regexp-after-yield-in-a"
			);
			const tokens = /** @type {{ type: { label: string } }[]} */ (
				parsedTokens(source, { ecmaVersion: "latest" })
			);
			expect(tokens.map((token) => token.type.label)).toContain("regexp");
			expect(acornTokens(source, { ecmaVersion: "latest" })).toMatchObject({
				error: "Unexpected token (1:23)"
			});
		});
	});

	describe("token stream", () => {
		it("reads escaped relational keywords as identifier tokens", () => {
			const source = fixture(
				"javascript",
				"babel-parser-es2022-class-properties-escaped-in-after-initializer-js-efd53a425d"
			);
			const tokens = [...Parser.tokenizer(source, { ecmaVersion: "latest" })];
			expect(
				tokens
					.filter(
						(token) => token.value === "in" || token.value === "instanceof"
					)
					.map((token) => token.type.label)
			).toEqual(["name", "name", "name"]);
			expect(tokenized(Parser, source, { ecmaVersion: "latest" })).toEqual(
				tokenized(acornPort.Parser, source, { ecmaVersion: "latest" })
			);
		});

		it("should stop iterating at eof and keep returning eof", () => {
			const tokenizer = Parser.tokenizer(
				fixture(
					"javascript",
					"parser-static-entry-points-tokenizes-like-acorn-2"
				),
				{ ecmaVersion: "latest" }
			);
			expect(Array.from(tokenizer, (token) => token.value)).toEqual(["a", "b"]);
			expect(tokenizer.getToken().type).toBe(tokTypes.eof);
			expect(tokenizer.getToken().type).toBe(tokTypes.eof);
		});

		it("should skip comments when nothing collects them", () => {
			const source = fixture(
				"javascript",
				"parser-tokenizer-token-stream-should-skip-comments-when-nothing-collects-them"
			);
			expect(labels(source)).toEqual(["name", "name", "name"]);
			expect(
				plain([...Parser.tokenizer(source, { ecmaVersion: "latest" })])
			).toEqual(
				plain([
					...acornPort.Parser.tokenizer(source, { ecmaVersion: "latest" })
				])
			);
		});

		it("should hand comments and tokens to callbacks like acorn", () => {
			const source = fixture(
				"javascript",
				"parser-tokenizer-token-stream-should-hand-comments-and-tokens-to-callbacks-like"
			);
			/** @typedef {{ line: number, column: number }} Place */
			/** @typedef {{ ecmaVersion: "latest", locations: boolean, onComment: (block: boolean, text: string, start: number, end: number, startLoc?: Place | null, endLoc?: Place | null) => void, onToken: (token: Token | acorn.Token) => void }} CallbackOptions */
			/**
			 * @template T
			 * @param {(source: string, options: CallbackOptions) => T} parse what parses it, ours or acorn's
			 * @returns {PlainData[]} each callback's arguments, in call order
			 */
			const calls = (parse) => {
				/** @type {(string | boolean | number | Token | acorn.Token | Place | null | undefined)[][]} */
				const seen = [];
				parse(source, {
					ecmaVersion: "latest",
					locations: true,
					onComment: (block, text, start, end, startLoc, endLoc) => {
						seen.push(["comment", block, text, start, end, startLoc, endLoc]);
					},
					onToken: (token) => {
						seen.push(["token", token]);
					}
				});
				return /** @type {PlainData[]} */ (plain(seen));
			};
			expect(calls(parseEstree)).toEqual(calls(acorn.parse));
			expect(calls(parseEstree).slice(0, 2)).toEqual([
				[
					"comment",
					true,
					" a ",
					0,
					7,
					{ line: 1, column: 0 },
					{ line: 1, column: 7 }
				],
				[
					"token",
					expect.objectContaining({ type: { label: "name" }, value: "x" })
				]
			]);
		});

		it("should show onTokenRead the parser at each token", () => {
			/** @type {[string, Tokenizer["value"]][]} */
			const seen = [];
			parseEstree(
				fixture(
					"javascript",
					"parser-tokenizer-token-stream-should-show-on-token-read-the-parser-at-each-token"
				),
				{
					ecmaVersion: "latest",
					onTokenRead: (instance) => {
						seen.push([instance.type.label, instance.value]);
					}
				}
			);
			expect(seen).toEqual([
				["name", "x"],
				["=", "="],
				["num", 1],
				[";", undefined],
				["eof", undefined]
			]);
		});

		it("should report an error's line and column without locations", () => {
			// CRLF counts as one line break and LS as another
			const tokenizer = Parser.tokenizer(
				fixture(
					"javascript",
					"parser-tokenizer-token-stream-should-report-an-error-s-line-and-column-without"
				),
				{
					ecmaVersion: "latest",
					sourceFile: "input.js"
				}
			);
			expect(() => [...tokenizer]).toThrow(
				expect.objectContaining({
					message: "Unexpected character '@' (3:2) in input.js",
					pos: 6,
					loc: expect.objectContaining({ line: 3, column: 2 })
				})
			);
		});

		it("should give an error naming its source file the code of one without", () => {
			const message = "Unterminated string constant";
			expect(parseErrorCode(`${message} (1:0) in input.js`)).toBe(
				"unterminated-string"
			);
			expect(parseErrorCode(`${message} (1:0)`)).toBe("unterminated-string");
			expect(parseErrorCode(`${message} (1:0) in a\nb.js`)).toBe(
				"unterminated-string"
			);
		});
	});

	describe("plugin hooks", () => {
		/**
		 * A plugin's subclass whose tokenizer starts inside a context of its own,
		 * as acorn-jsx's tag contexts do.
		 * @param {typeof Parser} parser the parser class to extend
		 * @param {typeof TokContext} Context that parser's context class
		 * @param {boolean} preserveSpace whether the context keeps whitespace
		 * @param {ContextReader=} override its own reader
		 * @returns {typeof Parser} the subclass
		 */
		const inContext = (parser, Context, preserveSpace, override) =>
			class extends parser {
				initialContext() {
					return [
						...super.initialContext(),
						new Context("plugin", false, preserveSpace, override)
					];
				}
			};

		it("should leave a plugin's own contexts to acorn's nextToken", () => {
			/** @type {[string, boolean, ContextReader | undefined][]} */
			const contexts = [
				// whitespace kept: no skip runs before readToken
				[
					fixture(
						"javascript",
						"parser-tokenizer-plugin-hooks-should-leave-a-plugin-s-own-contexts-to-acorn-s"
					),
					true,
					undefined
				],
				// a reader of its own, after the usual whitespace skip
				[
					fixture(
						"javascript",
						"parser-tokenizer-plugin-hooks-should-leave-a-plugin-s-own-contexts-to-acorn-s-2"
					),
					false,
					(parser) => parser.readWord()
				]
			];
			for (const [source, preserveSpace, override] of contexts) {
				const theirs = tokenized(
					inContext(
						acornPort.Parser,
						acornPort.TokContext,
						preserveSpace,
						override
					),
					source,
					{ ecmaVersion: "latest" }
				);
				expect(theirs).toMatchObject({ tokens: expect.any(Array) });
				expect(
					tokenized(
						inContext(Parser, TokContext, preserveSpace, override),
						source,
						{ ecmaVersion: "latest" }
					)
				).toEqual(theirs);
			}
		});
	});

	describe("directive prologues", () => {
		it.each([
			"strict-directive-before-addition",
			"strict-directive-before-subtraction"
		])("keeps %s as a binary expression", (name) => {
			const source = fixture("javascript", name);
			expect(Parser.tokenizer(source, { ecmaVersion: "latest" }).strict).toBe(
				false
			);
			expect(tokenized(Parser, source, { ecmaVersion: "latest" })).toEqual(
				tokenized(acornPort.Parser, source, { ecmaVersion: "latest" })
			);
		});

		it("should read a script strict as acorn does from its prologue", () => {
			for (const source of [
				fixture(
					"javascript",
					"parser-tokenizer-directive-prologues-should-read-a-script-strict-as-acorn-does-from-its-prologue"
				),
				fixture(
					"javascript",
					"parser-tokenizer-directive-prologues-should-read-a-script-strict-as-acorn-does-from-its-prologue-2"
				),
				fixture(
					"javascript",
					"parser-tokenizer-directive-prologues-should-read-a-script-strict-as-acorn-does-from-its-prologue-3"
				),
				fixture(
					"javascript",
					"parser-tokenizer-directive-prologues-should-read-a-script-strict-as-acorn-does-from-its-prologue-4"
				)
			]) {
				expect(tokenized(Parser, source, { ecmaVersion: "latest" })).toEqual(
					tokenized(acornPort.Parser, source, { ecmaVersion: "latest" })
				);
			}
		});

		it("should report tokens into an array as acorn does", () => {
			/** @type {Token[]} */
			const ours = [];
			/** @type {acorn.Token[]} */
			const theirs = [];
			[
				...Parser.tokenizer(
					fixture(
						"javascript",
						"parser-tokenizer-directive-prologues-should-report-tokens-into-an-array-as-acorn-does"
					),
					{
						ecmaVersion: "latest",
						onToken: ours
					}
				)
			];
			[
				...acornPort.Parser.tokenizer(
					fixture(
						"javascript",
						"parser-tokenizer-directive-prologues-should-report-tokens-into-an-array-as-acorn-does"
					),
					{
						ecmaVersion: "latest",
						onToken: theirs
					}
				)
			];
			expect(plain(ours)).toEqual(plain(theirs));
			expect(ours).not.toHaveLength(0);
		});

		it("should show onTokenRead the base tokenizer at each token", () => {
			/** @type {string[]} */
			const seen = [];
			[
				...Parser.tokenizer(
					fixture(
						"javascript",
						"parser-tokenizer-directive-prologues-should-report-tokens-into-an-array-as-acorn-does"
					),
					{
						ecmaVersion: "latest",
						onTokenRead: (instance) => {
							seen.push(instance.type.label);
						}
					}
				)
			];
			// each token is reported as the next is asked for, the first being the
			// start of input
			expect(seen).toEqual(["eof", "name", "=", "num"]);
		});
	});

	describe("position helpers", () => {
		it("should find the end of the next line break, CRLF as one", () => {
			expect(nextLineBreak("a\r\nb", 0)).toBe(3);
			expect(nextLineBreak("a\rb", 0)).toBe(2);
			expect(nextLineBreak("a\u2029b", 0)).toBe(2);
			expect(nextLineBreak("ab", 0)).toBe(-1);
			// a CR at the limit is a whole break, whatever follows it
			expect(nextLineBreak("a\r\nb", 0, 2)).toBe(2);
		});

		it("should shift a position along its line like acorn", () => {
			expect(new Position(2, 3).offset(4)).toEqual(
				expect.objectContaining({ line: 2, column: 7 })
			);
			expect(plain(new Position(2, 3).offset(4))).toEqual(
				plain(new acornPort.Position(2, 3).offset(4))
			);
		});
	});
});
