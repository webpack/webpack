"use strict";

const { SourceProcessor, parser } = require("../../lib/javascript/syntax");
const {
	OVERFLOW,
	answerOf,
	commentText,
	declaresPrint,
	fixtures,
	printOptions,
	readPrint,
	readRun,
	snapshotOf,
	snapshotText,
	tokenText,
	treeLines,
	unexplained,
	unlessOverflow,
	walkLine
} = require("./fixture");
const { parse, plain } = require("./javascriptParse");
const { invariantFindings, unexplainedScaling } = require("./syntaxInvariants");
const syntax = require("./syntaxInvariants/javascript");
const { purityRelation } = require("./syntaxInvariants/relations");

const { behaviorDifference } = syntax;

/** @import { Report } from "./syntaxInvariants/relations.js" */
/** @import { ParseEntry, Printers } from "./fixture.js" */
/** @import { ParserOptions } from "../../lib/javascript/syntax-parser.js" */

/**
 * A tree as one line: each node's type and range, then its scalar fields and
 * its children by key, so a snapshot shows the shape without ESTree's bulk.
 * @param {unknown} value a plain node, a list of them or a scalar
 * @returns {string} its text
 */
const treeText = (value) => {
	if (Array.isArray(value)) return `[${value.map(treeText).join(",")}]`;
	if (value === null || typeof value !== "object") return JSON.stringify(value);
	const node = /** @type {Record<string, unknown>} */ (value);
	if (typeof node.type !== "string") return JSON.stringify(node);
	/** @type {string[]} */
	const fields = [];
	for (const key of Object.keys(node)) {
		if (["type", "start", "end", "loc", "range"].includes(key)) continue;
		// A regexp's value is null where this Node.js can't build it; `regex` says it.
		if (key === "value" && node.regex !== undefined) continue;
		fields.push(`${key}=${treeText(node[key])}`);
	}
	return `${node.type}[${node.start},${node.end}](${fields.join(" ")})`;
};

/**
 * @param {unknown} value a token's value
 * @returns {string} it as the token line holds it
 */
const valueText = (value) => {
	if (typeof value === "bigint") return `${value}n`;
	if (value !== null && typeof value === "object") {
		const { pattern, flags } =
			/** @type {{ pattern: string, flags: string }} */ (value);
		return `/${pattern}/${flags}`;
	}
	return JSON.stringify(value);
};

/**
 * A parse error as a snapshot holds it; running out of stack only as that,
 * as where it runs out is the engine's.
 * @param {string} severity its severity
 * @param {number} start where it starts
 * @param {number} end where it ends
 * @param {string} code its code
 * @returns {string} the entry
 */
const errorText = (severity, start, end, code) =>
	code === "not-enough-stack-space"
		? OVERFLOW
		: tokenText(severity, [start, end], `:${code}`);

/**
 * A comment as every language's token line holds it; `onComment` hands over
 * its text without the delimiters, which locates the text in the source.
 * @param {string} source what it was read from
 * @param {boolean} block whether it is a block comment
 * @param {string} text its text
 * @param {number} start where it starts
 * @param {number} end where it ends
 * @returns {string} the entry
 */
const jsCommentText = (source, block, text, start, end) =>
	block
		? commentText(source, start, end, start + 2, start + 2 + text.length)
		: commentText(source, start, end, end - text.length, end);

/** @type {[RegExp, string][] | undefined} */
let errorCodes;

/**
 * The code `parseProgram`'s `parseError` names an error by, from the message
 * a tokenizer throws, as `syntax-parser.js` derives it.
 * @param {string} message the message, with its position appended
 * @returns {string} its code
 */
const errorCodeOf = (message) => {
	if (errorCodes === undefined) {
		/** @type {[string, string][]} */
		const codes = require("../../lib/javascript/parse-error-codes");

		errorCodes = codes.map(([template, code]) => [
			new RegExp(
				`^${template
					.replace(/[.+?^${}()|[\]\\]/g, "\\$&")
					.replace(/\*/g, "[\\s\\S]*")}$`
			),
			code
		]);
	}
	const bare = message.replace(/ \(\d+:\d+\)$/, "");
	// The table ends in a template matching any message.
	let index = 0;
	while (!errorCodes[index][0].test(bare)) index++;
	return errorCodes[index][1];
};

/**
 * Where a token's value sits inside its text, for the tokens whose value is a
 * part of it: a string's text between its quotes, a regular expression's
 * pattern, then its flags', and a private name's name after `#`.
 * @param {import("../../lib/javascript/syntax-tokenizer").TokenType} type its type
 * @param {unknown} value its value
 * @param {number} start where it starts
 * @param {number} end where it ends
 * @returns {number[]} the value's offset pairs, or none
 */
const valueRange = (type, value, start, end) => {
	const { tokTypes } = parser;
	if (type === tokTypes.string) return [start + 1, end - 1];
	if (type === tokTypes.privateId) return [start + 1, end];
	if (type === tokTypes.regexp) {
		const { flags } = /** @type {{ flags: string }} */ (value);
		const flagsStart = end - flags.length;
		return flags === ""
			? [start + 1, flagsStart - 1]
			: [start + 1, flagsStart - 1, flagsStart, end];
	}
	return [];
};

/**
 * Every token and comment the public JavaScript tokenizer reads, in order, as
 * one line: each one's type label, range and its value's range, then its value
 * where that is not the text it spans, and the error that stops it, then where
 * reading stopped.
 * @param {string} source a script or a module
 * @param {Partial<ParserOptions>} options what it is read as, over the latest grammar with a hashbang allowed
 * @returns {string} the token line
 */
const tokenLine = (source, options) => {
	/** @type {string[]} */
	const out = [];
	const tokenizer = parser.Parser.tokenizer(source, {
		ecmaVersion: "latest",
		allowHashBang: true,
		...options,
		onComment: (block, text, start, end) => {
			out.push(jsCommentText(source, block, text, start, end));
		}
	});
	try {
		for (;;) {
			const token = tokenizer.getToken();
			const { type, value, start, end } = token;
			if (type === parser.tokTypes.eof) {
				out.push(`end=${end}`);
				break;
			}
			out.push(
				tokenText(
					type.label,
					[start, end, ...valueRange(type, value, start, end)],
					value === undefined || String(value) === source.slice(start, end)
						? ""
						: `=${valueText(value)}`
				)
			);
		}
	} catch (err) {
		const { message, pos, raisedAt } =
			/** @type {Error & { pos?: number, raisedAt?: number }} */ (err);
		if (pos === undefined || raisedAt === undefined) {
			out.push(`throws: ${message}`);
		} else {
			out.push(errorText("error", pos, raisedAt, errorCodeOf(message)));
			out.push(`end=${pos}`);
		}
	}
	return out.join(" ");
};

/**
 * @param {string} source a script or a module
 * @returns {"module" | "script"} the goal a build reads it under, a module where neither works
 */
const sourceTypeOf = (source) => {
	const goal = syntax.goalFor(source);
	return goal === null ? "module" : goal.sourceType;
};

/**
 * @param {string} source what the run reads
 * @param {Partial<ParserOptions>} options the run's options
 * @param {string[] | undefined} log where `visit` writes each comment and token read
 * @returns {Partial<ParserOptions>} them, with recorders for both where there is a log
 */
const recording = (source, options, log) =>
	log === undefined
		? options
		: {
				...options,
				onComment: (block, text, start, end) => {
					log.push(jsCommentText(source, block, text, start, end));
				},
				onToken: (token) => {
					log.push(`${token.type.label}[${token.start},${token.end}]`);
				}
			};

/**
 * The public entry points a fixture's `parse.json` may name, the document
 * parse first; `SourceProcessor` logs the visitors its walk fires.
 * @type {Record<string, ParseEntry>}
 */
const ENTRIES = {
	// Over a build's options, as `javascriptParse.js` gives them.
	parse: {
		records: true,
		read: (source, options, log) => [
			answerOf(() =>
				treeText(
					plain(
						parse(
							source,
							/** @type {import("./javascriptParse").EstreeParseOptions} */ (
								recording(
									source,
									log === undefined ? options : { ...options, comments: false },
									log
								)
							)
						).ast
					)
				)
			)
		]
	},
	// `fields` reads the program's node, from a second parse.
	parseProgram: {
		positions: true,
		trees: true,
		read: (source, options, log, { pos, fields }) => {
			/** @type {string[]} */
			const errors = [];
			const tree = answerOf(() => {
				const program = parser.parseProgram(source, pos, {
					...options,
					parseError: (input, code, start, end, severity) => {
						errors.push(errorText(severity, start, end, code));
					}
				});
				return program === undefined
					? "undefined"
					: treeText(plain(parser.toEstreeObject(program)));
			});
			const values = [tree, errors.join(" ")];
			if (fields !== undefined) {
				values.push(
					answerOf(() => {
						const program = parser.parseProgram(source, pos, options);
						return program === undefined
							? "undefined"
							: treeLines(parser, [/** @type {number} */ (program)], fields);
					})
				);
			}
			return values;
		}
	},
	tokenizer: { read: (source, options) => [tokenLine(source, options)] },
	SourceProcessor: {
		walks: true,
		read: (source, options, log, { visit }) => [
			walkLine(SourceProcessor, parser, source, options, visit)
		]
	}
};

/**
 * The printers a print set's `print` may name.
 * @type {Printers}
 */
const PRINTERS = {
	Processor: SourceProcessor,
	enums: parser,
	minimizer: "jsMinify",
	load: () => require("../../lib/javascript/jsMinify"),
	asset: "index.js"
};

// The files the per-fixture tests are split into, so Jest runs them on as
// many workers; a fixture's file follows from its name alone, so adding one
// moves no other fixture's snapshots.
const SHARDS = 4;
const SKIPS_BABEL_CORPUS = process.versions.deno !== undefined;

/**
 * @param {string} name a fixture's directory name
 * @returns {number} the shard its tests run in, from 1 to `SHARDS`
 */
const shardOf = (name) => {
	let hash = 0;
	for (let i = 0; i < name.length; i++) {
		hash = (Math.imul(hash, 31) + name.charCodeAt(i)) | 0;
	}
	return ((hash >>> 0) % SHARDS) + 1;
};

/**
 * Snapshots each fixture of one shard and holds it to the invariants; each
 * `invariants-shard-<n>.unittest.js` calls it with its own number.
 * @param {number} shard the shard's number, from 1 to `SHARDS`
 * @returns {void}
 */
const describeFixtures = (shard) => {
	// Every input the JavaScript tests read is a fixture, and each one is read,
	// printed and held to the parser's and printer's own relations; a new fixture
	// needs no code.
	describe("JavaScript syntax — invariants", () => {
		for (const {
			name,
			dir,
			source,
			options,
			behavior,
			parses,
			expected
		} of fixtures("javascript")) {
			if (shardOf(name) !== shard) continue;
			// Babel's corpus runs the same parser and printer code on every runtime;
			// Deno skips it, as its runs there take the runtimes job past its timeout.
			const register =
				SKIPS_BABEL_CORPUS && name.startsWith("babel-parser-")
					? describe.skip
					: describe;
			register(name, () => {
				it("tokenizes", () => {
					expect(
						snapshotOf(
							source,
							tokenLine(source, { sourceType: sourceTypeOf(source) })
						)
					).toMatchSnapshot();
				});

				it("parses", () => {
					const sourceType = sourceTypeOf(source);
					const tree = answerOf(() =>
						treeText(plain(parse(source, { sourceType }).ast))
					);
					expect(snapshotOf(source, tree)).toMatchSnapshot();
					/** @type {string[]} */
					const errors = [];
					parser.parseProgram(source, 0, {
						sourceType,
						parseError: (input, code, start, end, severity) => {
							errors.push(errorText(severity, start, end, code));
						}
					});
					// The second entry, so the tree's stays as it was.
					expect(snapshotOf(source, errors.join(" "))).toMatchSnapshot();
					if (sourceType === "module") {
						// Read as a script too, as most tests read one: a third entry,
						// which says so alone where only `sourceType` differs.
						const script = answerOf(() => {
							const ast = /** @type {Record<string, unknown>} */ (
								plain(parse(source, { sourceType: "script" }).ast)
							);
							return treeText({ ...ast, sourceType: "module" }) === tree
								? "as the module"
								: treeText(ast);
						});
						expect(snapshotOf(source, script)).toMatchSnapshot();
					}
				});

				it.each(options.map((one) => [JSON.stringify(one), one]))(
					"prints %s",
					async (_title, one) => {
						if (declaresPrint(one)) {
							for (const value of await readPrint(PRINTERS, dir, source, one)) {
								expect(value).toMatchSnapshot();
							}
							return;
						}
						const { options: given, log } = printOptions(one);
						const code = answerOf(
							() =>
								/** @type {{ code: string }} */ (
									new SourceProcessor().process(source, given)
								).code
						);
						expect(snapshotOf(source, snapshotText(code))).toMatchSnapshot();
						if (log !== undefined) {
							expect(snapshotOf(source, log.join(" "))).toMatchSnapshot();
						}
					}
				);

				for (const run of parses) {
					it(`parses ${JSON.stringify(run)}`, () => {
						for (const value of readRun(ENTRIES, source, run)) {
							expect(value).toMatchSnapshot();
						}
					});
				}

				// A `behavior` entry naming no preset answers for a marked set; one
				// naming `format` or `beautify` answers for the invariants' own run.
				const marked = expected.filter(
					(entry) =>
						entry.relation === "behavior" && entry.presets === undefined
				);

				// Opt-in for the compressing sets, as running costs a fresh context per
				// run; the invariants run every script under the presets printing alone.
				if (behavior.length > 0) {
					it.each(behavior.map((one) => [JSON.stringify(one), one]))(
						"runs as its source when printed %s",
						(title, one) => {
							const { code } = /** @type {{ code: string }} */ (
								new SourceProcessor().process(source, printOptions(one).options)
							);
							const reports = behaviorDifference(source, code);
							// A marked fixture that is never run would hold nothing; Bun runs no
							// program that may make a promise, which Node.js runs instead.
							if (reports === null && process.versions.bun !== undefined) {
								return;
							}
							expect(reports).not.toBeNull();
							expect(
								unexplained(
									/** @type {Report[]} */ (reports).map((report) => ({
										preset: title,
										report
									})),
									marked,
									source
								)
							).toEqual([]);
						}
					);
				}

				it("holds its invariants", () => {
					expect(
						unexplained(
							invariantFindings(syntax, [[name, source]]),
							expected.filter((entry) => !marked.includes(entry)),
							source
						)
					).toEqual([]);
				});
			});
		}
	});
};

/**
 * Holds every fixture together to the relations no single one can show.
 * @returns {void}
 */
const describeAcrossFixtures = () => {
	describe("JavaScript syntax — invariants", () => {
		const all = fixtures("javascript");

		// Every fixture is read once before any is read again, so state one parse
		// leaves behind shows as a different answer for the next.
		it("reads each fixture alike between all the others", () => {
			const { reports } = purityRelation(
				all.map(({ name, source }) => ({
					what: name,
					digest: () => unlessOverflow(() => syntax.digest(source))
				}))
			);
			expect(reports.map((report) => report.repro)).toEqual([]);
		});

		// Only code compiled once counting starts is counted, so the fixtures a
		// `source(n)` builds are minified by a copy of the syntax loaded for them.
		it("does work in proportion to each fixture's size", () => {
			const left = unexplainedScaling(() => {
				/** @type {typeof syntax | undefined} */
				let fresh;
				jest.isolateModules(() => {
					fresh = require("./syntaxInvariants/javascript");
				});
				return /** @type {typeof syntax} */ (fresh);
			}, all);
			// A runtime without V8's inspector has nothing to count with.
			if (left !== null) expect(left).toEqual([]);
		});
	});
};

module.exports = { SHARDS, describeAcrossFixtures, describeFixtures, shardOf };
