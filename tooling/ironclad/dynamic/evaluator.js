/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Compiles source text at run time, for `library/evaluate.js`: webpack's own
 * parser, `lower.js` and `bytecode.js`, themselves compiled ahead. Linked only
 * into a program that evaluates code.
 */

const syntax = require("../../../lib/javascript/syntax");
const { assemble } = require("./bytecode");
const { INTRINSICS } = require("./intrinsics");
const {
	lowerEvaluated,
	lowerFunctionSource,
	notePlaces,
	readScopes
} = require("./lower");
const { describeParseError, parseSource } = require("./parse");
const { fieldOf } = require("./scopes");

const { Field, NodeType } = syntax.parser;

/** @import { SyntaxTree } from "../../../lib/javascript/syntax-core.js" */
/** @import { LoweredFunction } from "./lower.js" */
/** @import { Parsed } from "./parse.js" */
/** @import { OuterScopes, Scope } from "./scopes.js" */

// The text that was parsed last.
let parsing = "";

/**
 * @param {string} text a source
 * @param {boolean} strict whether it is in strict mode from its start
 * @returns {Parsed} its tree
 */
const parse = (text, strict) => {
	parsing = text;
	return parseSource(text, {
		sourceType: "script",
		allowHashBang: true,
		importPhases: true,
		strict
	});
};

/**
 * Parses code between what allows it to be there, which must stay whole.
 * @param {string} before what comes before it, up to the brace that opens a function's body
 * @param {string} text the code
 * @param {string} after what comes after it
 * @param {boolean} strict whether it is in strict mode from its start
 * @returns {{ root: number, site: SyntaxTree, text: string, ahead: number }} the body's tree, the text that is in, and how much of that comes before the code
 */
const parseWithin = (before, text, after, strict) => {
	const whole = `${before}${text}\n${after}`;
	const { root, site } = parse(whole, strict);
	let body = 0;
	site.findNode(root, (node) => {
		if (
			site.type(node) !== NodeType.BlockStatement ||
			site.start(node) !== before.length - 1
		) {
			return undefined;
		}
		body = node;
		return true;
	});
	if (body === 0 || site.end(body) !== before.length + text.length + 2) {
		site.release();
		throw new SyntaxError("Unexpected token '}'");
	}
	return { root: body, site, text: whole, ahead: before.length };
};

/**
 * Parses the code of a direct `eval`, which may use what the function around
 * it has: `new.target`, `super` and a class's private names.
 * @param {string} text the code
 * @param {OuterScopes} outer the scopes around it
 * @returns {{ root: number, site: SyntaxTree, text: string, ahead: number }} its tree, the text that is in, and how much of that comes before the code
 */
const parseDirect = (text, outer) => {
	try {
		return { ...parse(text, outer.strict), text, ahead: 0 };
	} catch (err) {
		const { kind } = outer.scope.owner.receiver;
		if (kind === "program" || !/\bnew\b|\bsuper\b|#/.test(text)) throw err;
		if (kind === "function") {
			return parseWithin("(function () {", text, "})", outer.strict);
		}
		if (!outer.strict) return parseWithin("({ m() {", text, "} })", false);
		/** @type {Set<string>} */
		const names = new Set();
		for (
			let at = /** @type {Scope | null} */ (outer.scope);
			at !== null;
			at = at.parent
		) {
			for (const name of at.variables.keys()) {
				if (name.startsWith("#")) names.add(name);
			}
		}
		const fields = [...names].map((name) => `${name}; `).join("");
		return kind === "derived"
			? parseWithin(
					`(class extends Object { ${fields}constructor() {`,
					text,
					"} })",
					true
				)
			: parseWithin(`(class { ${fields}m() {`, text, "} })", true);
	}
};

/**
 * What only the runtime makes.
 * @typedef {object} Maker
 * @property {(source: string, constants: unknown[], words: number[], fields: number[], ahead: number) => unknown} newCode makes a function's code, given how much was put before the source
 * @property {unknown} hole what a variable not yet initialized holds
 * @property {boolean} tellsPlaces whether the code says where in the source its instructions stand
 */

/** @type {Maker} */
let maker;
// The text of what is being compiled.
let source = "";
// How much of that comes before what was given.
let ahead = 0;

/**
 * @param {Maker} given what makes code from here on
 * @returns {void}
 */
const useMaker = (given) => {
	maker = given;
	notePlaces(given.tellsPlaces);
};

/**
 * @param {LoweredFunction} lowered a function
 * @returns {unknown} its code
 */
const makeCode = (lowered) =>
	assemble(lowered, {
		makeCode: ({ constants, words, fields }) =>
			maker.newCode(source, constants, words, fields, ahead),
		hole: maker.hole,
		tellsPlaces: maker.tellsPlaces,
		intrinsics: INTRINSICS
	});

/**
 * @param {() => unknown} make compiles something
 * @returns {unknown} its code, what is wrong with it as a text, or `undefined` when it nests too deep
 */
const guarded = (make) => {
	try {
		return make();
	} catch (err) {
		if (err instanceof RangeError) return undefined;
		if (err instanceof SyntaxError) {
			return err.message.startsWith("Not enough stack")
				? undefined
				: describeParseError(parsing, err);
		}
		throw err;
	} finally {
		source = "";
		ahead = 0;
		parsing = "";
	}
};

/**
 * Compiles code that `eval` or a host runs.
 * @param {string} text its source
 * @param {boolean} isScript whether its names are a script's, else an `eval`'s
 * @param {string | undefined} scopes for a direct `eval`, the scopes around it as `writeScopes` writes them
 * @param {number} base what the places of the variables modules share start from
 * @param {unknown[]} namespaces the names of the namespaces it may read, each before that
 * @returns {unknown} the code of a function that runs it, or what is wrong with it
 */
const compileCode = (text, isScript, scopes, base, namespaces) =>
	guarded(() => {
		/** @type {OuterScopes | null} */
		let outer = null;
		if (scopes !== undefined) {
			outer = readScopes(scopes, base);
			for (
				let at = /** @type {Scope | null} */ (outer.scope);
				at !== null;
				at = at.parent
			) {
				for (let i = 0; i < namespaces.length; i += 2) {
					const variable = at.variables.get(String(namespaces[i]));
					if (variable !== undefined && variable.kind === "import") {
						variable.value = namespaces[i + 1];
					}
				}
			}
		}
		const parsed =
			outer === null
				? { ...parse(text, false), text, ahead: 0 }
				: parseDirect(text, outer);
		try {
			({ text: source, ahead } = parsed);
			return makeCode(
				lowerEvaluated(source, {
					...parsed,
					goal: isScript ? "script" : "eval",
					outer
				})
			);
		} finally {
			parsed.site.release();
		}
	});

/**
 * @param {string} prefix what a function starts with
 * @param {string} parameters the source of its parameters, which are none
 * @param {unknown} err what the parser said of them
 * @returns {unknown} the error, as V8 words it where they end before their source does
 */
const describeParameters = (prefix, parameters, err) => {
	if (!(err instanceof SyntaxError)) return err;
	const failed = parsing;
	const { message, pos = 0 } = /** @type {SyntaxError & { pos?: number }} */ (
		err
	);
	if (message.startsWith("Unterminated comment")) {
		return new SyntaxError("Unexpected end of arg string");
	}
	// Where the parser stopped, or a bracket before that.
	let end = pos - prefix.length - 3;
	if (end >= parameters.length) end = parameters.lastIndexOf(")");
	for (; end > -1; end = end > 0 ? parameters.lastIndexOf(")", end - 1) : -1) {
		try {
			parse(
				`(${prefix} (${parameters.slice(0, end)}) {})`,
				false
			).site.release();
			return new SyntaxError("Arg string terminates parameters early");
		} catch (_err) {
			// They do not end there.
		}
	}
	parsing = failed;
	return err;
};

/**
 * `CreateDynamicFunction`.
 * @param {string} prefix what a function of its kind starts with
 * @param {string} parameters its parameters' source
 * @param {string} body its body's source
 * @returns {unknown} the code of a function that makes it, or what is wrong with it
 */
const compileFunction = (prefix, parameters, body) =>
	guarded(() => {
		// Each must be whole by itself, the parameters first.
		try {
			parseWithin(
				`(${prefix} (${parameters}\n) {`,
				"",
				"})",
				false
			).site.release();
		} catch (err) {
			throw describeParameters(prefix, parameters, err);
		}
		const text = `${prefix} anonymous(${parameters}\n) {\n${body}\n}`;
		let isWhole = false;
		try {
			parseWithin(`(${prefix} () {`, `\n${body}`, "})", false).site.release();
			isWhole = true;
		} catch (_err) {
			// Told below, as what V8 finds, which reads all at once.
		}
		if (!isWhole) {
			parse(`(${text})`, false).site.release();
			throw new SyntaxError("Single function literal required");
		}
		const { root, site } = parse(text, false);
		try {
			source = text;
			return makeCode(
				lowerFunctionSource(text, site, root, fieldOf(site, Field.body, root))
			);
		} finally {
			site.release();
		}
	});

module.exports = { compileCode, compileFunction, useMaker };
