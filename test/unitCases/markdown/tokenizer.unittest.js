"use strict";

const { markdown } = require("webpack");
const { fixture } = require("../../helpers/fixture");
const {
	source: direct
} = require("../../fixtures/markdown/_shared/review-deep-emphasis-direct/fixture");
const {
	source: joined
} = require("../../fixtures/markdown/_shared/review-deep-emphasis-joined/fixture");

const { parser } = markdown.syntax;
// The public declaration omits internal fields checked by the lifecycle tests.
const Tokenizer =
	/** @type {typeof import("../../../lib/markdown/syntax-parser").Tokenizer} */ (
		parser.Tokenizer
	);

/** @typedef {[number, string, number, number, number]} TokenEvent */
/** @typedef {[string, string, number, number, "error" | "warning"]} TokenError */

class RecordingTokenizer extends Tokenizer {
	constructor() {
		super();
		/** @type {TokenEvent[]} */
		this.events = [];
		/** @type {TokenError[]} */
		this.errors = [];
	}

	/**
	 * @param {string} input source
	 * @param {number} type token kind
	 * @param {number} start token start
	 * @param {number} end token end
	 * @returns {void}
	 */
	onEnter(input, type, start, end) {
		this.events.push([1, input, type, start, end]);
	}

	/**
	 * @param {string} input source
	 * @param {number} type token kind
	 * @param {number} start token start
	 * @param {number} end token end
	 * @returns {void}
	 */
	onExit(input, type, start, end) {
		this.events.push([-1, input, type, start, end]);
	}

	/**
	 * @param {string} input source
	 * @param {string} code problem code
	 * @param {number} start problem start
	 * @param {number} end problem end
	 * @param {"error" | "warning"} severity problem severity
	 * @returns {void}
	 */
	onParseError(input, code, start, end, severity) {
		this.errors.push([input, code, start, end, severity]);
	}
}

/**
 * @param {string} input source
 * @param {number=} pos start offset
 * @returns {{ events: TokenEvent[], errors: TokenError[] }} callback events
 */
const record = (input, pos = 0) => {
	/** @type {TokenEvent[]} */
	const events = [];
	/** @type {TokenError[]} */
	const errors = [];
	expect(
		parser.tokenize(input, pos, {
			enter: (source, type, start, end) => {
				events.push([1, source, type, start, end]);
			},
			exit: (source, type, start, end) => {
				events.push([-1, source, type, start, end]);
			},
			parseError: (source, code, start, end, severity) => {
				errors.push([source, code, start, end, severity]);
			}
		})
	).toBe(input.length);
	return { events, errors };
};

/**
 * Check tokens without recursively walking or serializing their nesting.
 * @param {string} source the fixture source
 * @returns {{ strong: number, emphasis: number, deepest: number }} formatting counts
 */
const tokensOf = (source) => {
	/** @type {[number, number, number][]} */
	const stack = [];
	let depth = 0;
	let deepest = 0;
	let strong = 0;
	let emphasis = 0;
	const end = parser.tokenize(source, 0, {
		enter: (_input, type, start, end) => {
			const parent = stack[stack.length - 1];
			if (parent !== undefined && (start < parent[1] || end > parent[2])) {
				throw new Error("Token range leaves its parent");
			}
			stack.push([type, start, end]);
			if (type === parser.TokenType.strong) {
				strong++;
				depth++;
				deepest = Math.max(deepest, depth);
			} else if (type === parser.TokenType.emphasis) {
				emphasis++;
			}
		},
		exit: (_input, type, start, end) => {
			const opened = stack.pop();
			if (
				opened === undefined ||
				opened[0] !== type ||
				opened[1] !== start ||
				opened[2] !== end
			) {
				throw new Error("Token exit does not match its enter");
			}
			if (type === parser.TokenType.strong) depth--;
		}
	});
	expect(end).toBe(source.length);
	expect(stack).toEqual([]);
	expect(depth).toBe(0);
	return { strong, emphasis, deepest };
};

describe("Markdown Tokenizer", () => {
	it("resets its cursor and source between inputs", () => {
		const tokenizer = new RecordingTokenizer();
		for (const name of ["spec-nested-tab-offset", "nested-token-lists"]) {
			const source = fixture("markdown", name);
			const expected = record(source, 7);
			tokenizer.events.length = 0;
			tokenizer.errors.length = 0;
			expect(tokenizer.tokenize(source, 7)).toBe(source.length);
			expect(tokenizer.events).toEqual(expected.events);
			expect(tokenizer.errors).toEqual(expected.errors);
			expect(tokenizer._source).toBe("");
			expect(tokenizer._lines).toEqual([]);
			expect(tokenizer._lineIndex).toBe(0);
		}
	});

	it("reports errors through its handler and releases the source", () => {
		const complete = fixture("markdown", "fence-meta-and-html-block");
		const source = complete.slice(0, complete.indexOf("```", 3));
		const tokenizer = new RecordingTokenizer();
		const expected = record(source);
		expect(tokenizer.tokenize(source)).toBe(source.length);
		expect(tokenizer.events).toEqual(expected.events);
		expect(tokenizer.errors).toEqual([
			[source, "unclosed-code-fence", 0, source.length, "error"]
		]);
		expect(tokenizer._source).toBe("");
		expect(new Tokenizer().tokenize(source)).toBe(source.length);
		expect(parser.tokenize(source)).toBe(source.length);
	});

	it.each(["block", "inline"])(
		"releases the source after a %s handler throws and can run again",
		(mode) => {
			const source = fixture("markdown", "review-tokenizer-triples");
			const tokenizer = new RecordingTokenizer();
			const onEnter = tokenizer.onEnter;
			const failure = new Error("token handler failed");
			tokenizer.onEnter = () => {
				throw failure;
			};
			expect(() =>
				mode === "block"
					? tokenizer.tokenize(source)
					: tokenizer.tokenizeText(source, 0, source.length)
			).toThrow(failure);
			expect(tokenizer._source).toBe("");
			expect(tokenizer._lines).toEqual([]);
			expect(tokenizer._lineIndex).toBe(0);
			tokenizer.onEnter = onEnter;
			expect(tokenizer.tokenize(source)).toBe(source.length);
			expect(tokenizer.events).toEqual(record(source).events);
		}
	);

	it("keeps nested callback tokenizations independent", () => {
		const source = fixture("markdown", "nested-token-lists");
		const nestedSource = fixture("markdown", "review-tokenizer-triples");
		const expected = record(source);
		const expectedNested = record(nestedSource);
		/** @type {TokenEvent[]} */
		const events = [];
		/** @type {TokenEvent[]} */
		const nested = [];
		let entered = false;
		expect(
			parser.tokenize(source, 0, {
				enter: (input, type, start, end) => {
					events.push([1, input, type, start, end]);
					if (entered) return;
					entered = true;
					expect(
						parser.tokenize(nestedSource, 0, {
							enter: (inner, kind, from, to) => {
								nested.push([1, inner, kind, from, to]);
							},
							exit: (inner, kind, from, to) => {
								nested.push([-1, inner, kind, from, to]);
							}
						})
					).toBe(nestedSource.length);
				},
				exit: (input, type, start, end) => {
					events.push([-1, input, type, start, end]);
				}
			})
		).toBe(source.length);
		expect(events).toEqual(expected.events);
		expect(nested).toEqual(expectedNested.events);
	});

	for (const outer of ["block", "inline"]) {
		for (const inner of ["block", "inline"]) {
			it.each([false, true])(
				`rejects ${inner} reentry during ${outer} tokenization (caught: %s)`,
				(caught) => {
					const source = fixture("markdown", "nested-token-lists");
					const nested = fixture("markdown", "review-tokenizer-triples");
					const tokenizer = new RecordingTokenizer();
					const expected = new RecordingTokenizer();
					/**
					 * @param {RecordingTokenizer} target the tokenizer
					 * @returns {void}
					 */
					const run = (target) => {
						if (outer === "block") target.tokenize(source);
						else target.tokenizeText(source, 0, source.length);
					};
					run(expected);
					const onEnter = tokenizer.onEnter;
					let entered = false;
					tokenizer.onEnter = (input, type, start, end) => {
						onEnter.call(tokenizer, input, type, start, end);
						if (entered) return;
						entered = true;
						/** @returns {void} */
						const reenter = () => {
							if (inner === "block") tokenizer.tokenize(nested);
							else tokenizer.tokenizeText(nested, 0, nested.length);
						};
						if (caught) expect(reenter).toThrow(/already tokenizing/);
						else reenter();
					};
					if (caught) {
						run(tokenizer);
						expect(tokenizer.events).toEqual(expected.events);
						expect(tokenizer.errors).toEqual(expected.errors);
					} else {
						expect(() => run(tokenizer)).toThrow(/already tokenizing/);
					}
					expect(tokenizer._source).toBe("");
					expect(tokenizer._lines).toEqual([]);
					expect(tokenizer._lineIndex).toBe(0);
					tokenizer.onEnter = onEnter;
					tokenizer.events.length = 0;
					tokenizer.errors.length = 0;
					run(tokenizer);
					expect(tokenizer.events).toEqual(expected.events);
					expect(tokenizer.errors).toEqual(expected.errors);
				}
			);
		}
	}

	it("tokenizes inline ranges with overridable handlers", () => {
		const source = fixture("markdown", "review-tokenizer-triples");
		const tokenizer = new RecordingTokenizer();
		tokenizer.tokenizeText(source, 0, source.length);
		expect(tokenizer.events[0]).toEqual([
			1,
			source,
			parser.TokenType.chunkText,
			0,
			source.length
		]);
		expect(tokenizer.events[tokenizer.events.length - 1]).toEqual([
			-1,
			source,
			parser.TokenType.chunkText,
			0,
			source.length
		]);
		expect(tokenizer._source).toBe("");
	});

	// Counted, as a snapshot of 50,000 nested tokens says nothing readable.
	it.each([
		["direct", direct],
		["joined", joined]
	])("emits every nested token for %s content", (_name, build) => {
		const depth = 50000;
		expect(tokensOf(build(depth))).toEqual({
			strong: depth,
			emphasis: 0,
			deepest: depth
		});
	});
});
