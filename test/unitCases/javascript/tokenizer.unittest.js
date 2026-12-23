"use strict";

const acorn = require("acorn");
const {
	Parser,
	TokContext,
	WebpackParser,
	nextLineBreak,
	parseErrorCode,
	tokTypes
} = require("../../../lib/javascript/syntax-parser");
const { fixture, fixtures } = require("../../helpers/fixture");
const { parseEstree, plain } = require("../../helpers/javascriptParse");

/** @import { CollectedComment, Options, Token } from "../../../lib/javascript/syntax-parser.js" */
/** @import { Tokenizer } from "../../../lib/javascript/syntax-tokenizer.js" */
/** @import { PlainData } from "../../helpers/javascriptParse.js" */
/** @typedef {(parser: Tokenizer) => void} ContextReader how a plugin's context reads its next token */
/** @typedef {{ type: string, value: string, start: number, end: number }} CommentFields the fields acorn's and the lazy comments share */
/**
 * acorn's exports, whose classes have the shape of ours, which is what the port promises.
 * @typedef {typeof acorn & Pick<typeof import("../../../lib/javascript/syntax-parser"), "Parser" | "TokContext">} AcornExports
 */

const acornPort = /** @type {AcornExports} */ (acorn);
const LATEST = /** @type {const} */ ({ ecmaVersion: "latest" });

/**
 * @param {string} name what a tokenizer fixture is named after `parser-tokenizer-`
 * @returns {string} its source
 */
const js = (name) => fixture("javascript", `parser-tokenizer-${name}`);

/**
 * Every token a tokenizer reads from a source with the comments it collected
 * meanwhile, or the error it threw with where it was raised.
 * @param {typeof Parser} parser the parser class whose tokenizer to run
 * @param {string} source the program text
 * @param {Partial<Options>} options tokenizer options
 * @param {CommentFields[]=} comments what `options` collects comments into
 * @returns {PlainData} the outcome as plain data
 */
const tokenized = (parser, source, options, comments = []) => {
	try {
		const tokens = [...parser.tokenizer(source, options)];
		return plain({
			tokens,
			comments:
				"lazyComments" in options
					? comments.map(({ type, value, start, end }) => ({
							type,
							value,
							start,
							end
						}))
					: comments
		});
	} catch (err) {
		const { message, pos, loc, raisedAt } =
			/** @type {Error & { pos?: number, loc?: { line: number, column: number }, raisedAt?: number }} */ (
				err
			);
		return plain({ message, pos, loc, raisedAt });
	}
};

// They cross the ecmaVersion gates and the locations and ranges bookkeeping.
/** @type {[string, Partial<Options>][]} */
const OPTION_SETS = [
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
		{ ...LATEST, locations: true, ranges: true, sourceFile: "input.js" }
	],
	["latest", LATEST],
	["latest module", { ...LATEST, sourceType: "module" }],
	["latest without hashbang", { ...LATEST, allowHashBang: false }]
];

describe("Parser.tokenizer", () => {
	it.each(OPTION_SETS)("tokenizes like acorn as %s", (_name, options) => {
		const sources = fixtures("javascript").filter(({ name }) =>
			/^(parser-tokenizer-(tokenizes|token-stream|directive)|strict-directive-before|babel-parser-es2022-class-properties-escaped-in-)/.test(
				name
			)
		);
		expect(sources.length).toBeGreaterThan(160);
		/** @type {string[]} */
		const differing = [];
		for (const { name, source } of sources) {
			/** @type {acorn.Comment[]} */
			const expectedComments = [];
			/** @type {CollectedComment[]} */
			const comments = [];
			const collecting = { ...options, onComment: expectedComments };
			const theirs = tokenized(
				acornPort.Parser,
				source,
				/** @type {Partial<Options>} */ (
					/** @type {acorn.Options} */ (collecting)
				),
				expectedComments
			);
			const skipping = JSON.stringify(
				tokenized(acornPort.Parser, source, options)
			);
			/** @type {[string, PlainData, string][]} */
			const runs = [
				[
					"Parser",
					tokenized(
						Parser,
						source,
						{ ...options, onComment: comments },
						comments
					),
					JSON.stringify(theirs)
				],
				[
					"Parser, comments skipped",
					tokenized(Parser, source, options),
					skipping
				]
			];
			// webpack's own tokens hold offsets alone
			if (!options.locations && !options.ranges) {
				/** @type {CollectedComment[]} */
				const lazyComments = [];
				runs.push(
					[
						"WebpackParser",
						tokenized(
							WebpackParser,
							source,
							/** @type {Partial<Options>} */ ({ ...options, lazyComments }),
							lazyComments
						),
						JSON.stringify(theirs)
					],
					[
						"WebpackParser, comments skipped",
						tokenized(WebpackParser, source, options),
						skipping
					]
				);
			}
			for (const [parser, ours, expected] of runs) {
				if (JSON.stringify(ours) !== expected) {
					differing.push(`${name}, ${parser}`);
				}
			}
		}
		expect(differing).toEqual([]);
	});

	it("should stop iterating at eof and keep returning eof", () => {
		const tokenizer = Parser.tokenizer(
			fixture(
				"javascript",
				"parser-static-entry-points-tokenizes-like-acorn-2"
			),
			LATEST
		);
		expect(Array.from(tokenizer, (token) => token.value)).toEqual(["a", "b"]);
		expect(tokenizer.getToken().type).toBe(tokTypes.eof);
		expect(tokenizer.getToken().type).toBe(tokTypes.eof);
	});

	it("should hand comments and tokens to callbacks like acorn", () => {
		/** @typedef {{ line: number, column: number }} Place */
		/** @typedef {{ ecmaVersion: "latest", locations: boolean, onComment: (block: boolean, text: string, start: number, end: number, startLoc?: Place | null, endLoc?: Place | null) => void, onToken: (token: Token | acorn.Token) => void }} CallbackOptions */
		/**
		 * @param {(source: string, options: CallbackOptions) => void} parse what parses it, ours or acorn's
		 * @returns {PlainData} each callback's arguments, in call order
		 */
		const calls = (parse) => {
			const onComment = jest.fn();
			const onToken = jest.fn();
			parse(
				js("token-stream-should-hand-comments-and-tokens-to-callbacks-like"),
				{ ...LATEST, locations: true, onComment, onToken }
			);
			return plain([
				onComment.mock.calls,
				onToken.mock.calls,
				onComment.mock.invocationCallOrder.map(
					(order) =>
						onToken.mock.invocationCallOrder.filter((other) => other < order)
							.length
				)
			]);
		};
		const ours = calls(parseEstree);
		expect(ours).toEqual(calls(acorn.parse));
		expect(ours).toMatchObject([
			[
				[true, " a ", 0, 7, { line: 1, column: 0 }, { line: 1, column: 7 }],
				[false, " b", 10, 14, { line: 1, column: 10 }, { line: 1, column: 14 }]
			],
			expect.any(Array),
			[0, 1]
		]);
	});

	it("should report tokens into an array as acorn does, and each to onTokenRead", () => {
		const source = js(
			"directive-prologues-should-report-tokens-into-an-array-as-acorn-does"
		);
		/** @type {Token[]} */
		const ours = [];
		/** @type {acorn.Token[]} */
		const theirs = [];
		/** @type {string[]} */
		const seen = [];
		tokenized(Parser, source, {
			...LATEST,
			onToken: ours,
			onTokenRead: (instance) => {
				seen.push(instance.type.label);
			}
		});
		Array.from(acorn.tokenizer(source, { ...LATEST, onToken: theirs }));
		expect(theirs).not.toHaveLength(0);
		expect(plain(ours)).toEqual(plain(theirs));
		// reported as the next is asked for, the first being the start of input
		expect(seen).toEqual(["eof", "name", "=", "num"]);
	});

	it("should show onTokenRead the parser at each token", () => {
		/** @type {[string, Tokenizer["value"]][]} */
		const seen = [];
		parseEstree(
			js("token-stream-should-show-on-token-read-the-parser-at-each-token"),
			{
				...LATEST,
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
		expect(
			tokenized(
				Parser,
				js("token-stream-should-report-an-error-s-line-and-column-without"),
				{ ...LATEST, sourceFile: "input.js" }
			)
		).toMatchObject({
			message: "Unexpected character '@' (3:2) in input.js",
			pos: 6,
			loc: { line: 3, column: 2 }
		});
	});

	it.each(["", " in input.js", " in a\nb.js"])(
		"should give an error the same code with its file named as %j",
		(file) => {
			expect(parseErrorCode(`Unterminated string constant (1:0)${file}`)).toBe(
				"unterminated-string"
			);
		}
	);

	it("should leave a plugin's own contexts to acorn's nextToken", () => {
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
		const name = "plugin-hooks-should-leave-a-plugin-s-own-contexts-to-acorn-s";
		for (const [
			source,
			preserveSpace,
			override
		] of /** @type {[string, boolean, ContextReader | undefined][]} */ ([
			// whitespace kept: no skip runs before readToken
			[js(name), true, undefined],
			// a reader of its own, after the usual whitespace skip
			[js(`${name}-2`), false, (/** @type {Tokenizer} */ at) => at.readWord()]
		])) {
			const [ours, theirs] = [
				inContext(Parser, TokContext, preserveSpace, override),
				inContext(
					acornPort.Parser,
					acornPort.TokContext,
					preserveSpace,
					override
				)
			].map((parser) => tokenized(parser, source, LATEST));
			expect(theirs).toMatchObject({ tokens: expect.any(Array) });
			expect(ours).toEqual(theirs);
		}
	});

	it("should find the end of the next line break, CRLF as one", () => {
		expect(nextLineBreak("a\r\nb", 0)).toBe(3);
		expect(nextLineBreak("a\rb", 0)).toBe(2);
		expect(nextLineBreak("a\u2029b", 0)).toBe(2);
		expect(nextLineBreak("ab", 0)).toBe(-1);
		// a CR at the limit is a whole break, whatever follows it
		expect(nextLineBreak("a\r\nb", 0, 2)).toBe(2);
	});
});
