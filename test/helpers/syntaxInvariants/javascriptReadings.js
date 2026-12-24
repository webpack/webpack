/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { HookMap } = require("tapable");
const JavascriptParser = require("../../../lib/javascript/JavascriptParser");
const { fromEstreeObject, parseProgram, toEstreeObject } =
	require("../../../lib/javascript/syntax").parser;
const { copyOf, plainText } = require("../javascriptParse");

/** @import { CollectedComment, EstreeObjectOptions, EstreeSource } from "../../../lib/javascript/syntax-parser.js" */
/** @import { Report } from "./relations.js" */
/** @import { CallExpression, Expression, Node, Program } from "estree" */
/** @import { JavascriptNodeReader, PathTaps } from "../../../lib/javascript/JavascriptParser.js" */
/** @import { AstValue } from "../../../tooling/compare-js-tools.js" */
/** @import { ParserState, PreparsedAst } from "../../../lib/module/Parser.js" */
/** @import { SyncBailHook } from "tapable" */
/** @typedef {JavascriptParser["hooks"]} ParserHooks */
/** @typedef {{ [K in keyof ParserHooks]: ParserHooks[K] extends HookMap<infer H> ? H : ParserHooks[K] }[keyof ParserHooks]} ParserHook each hook of the parser, a HookMap's by its hooks */
/** @typedef {SyncBailHook<Parameters<ParserHook["call"]>[number][], ReturnType<ParserHook["call"]>>} TracedHook any of them, taking any of their arguments */

// The names the HookMaps are tapped for: free variables and members, each where
// a source can hold it, and node types, which only some hooks are keyed by.
const NAMES = `
	require module exports define this import.meta Object Object.defineProperty Array
	Symbol console process undefined __webpack_require__ fn a b x
`
	.trim()
	.split(/\s+/);
const TYPES = `
	Identifier MemberExpression CallExpression NewExpression ConditionalExpression
	LogicalExpression BinaryExpression UnaryExpression TemplateLiteral
	TaggedTemplateExpression Literal ArrayExpression ChainExpression MetaProperty
	ThisExpression VariableDeclaration FunctionDeclaration ClassDeclaration
	ImportDeclaration ExportNamedDeclaration
`
	.trim()
	.split(/\s+/);
const TYPE_KEYED = new Set(["evaluate", "isPure"]);

/**
 * @param {string} source a source
 * @returns {string[]} the names it can hold
 */
const namesIn = (source) =>
	NAMES.filter(
		(name) =>
			source.includes("\\") ||
			name.split(".").every((part) => source.includes(part))
	);

/**
 * Describes a hook argument the same way for both inputs.
 * @template T
 * @param {T} value the argument
 * @returns {string} its description
 */
const describeValue = (value) => {
	if (value !== null && typeof value === "object") {
		/** @type {{ type?: string, range?: [number, number] }} */
		const node = value;
		if (typeof node.type === "string" && Array.isArray(node.range)) {
			return `${node.type}@${node.range[0]}-${node.range[1]}`;
		}
		return Array.isArray(value) ? `[${value.length}]` : "{}";
	}
	return typeof value === "string" ? JSON.stringify(value) : String(value);
};

/**
 * The ESTree AST a loader could hand webpack for a source, with its comments.
 * @param {string} source the source
 * @returns {PreparsedAst} the program, as plain objects
 */
const preparsedAst = (source) => {
	/**
	 * @param {"auto" | "script"} sourceType what to read it as
	 * @returns {PreparsedAst} the program
	 */
	const parseAs = (sourceType) => {
		/** @type {CollectedComment[]} */
		const comments = [];
		const program = parseProgram(source, 0, {
			sourceType,
			allowReturnOutsideFunction: sourceType === "script",
			comments
		});
		return /** @type {PreparsedAst} */ (
			Object.assign(/** @type {Node} */ (toEstreeObject(program)), { comments })
		);
	};
	try {
		return parseAs("auto");
	} catch (_err) {
		return parseAs("script");
	}
};

/**
 * Parses a source with every hook tapped, once by object and once by path.
 * @param {string} source the source
 * @param {boolean} preparsed whether to pass it as an ESTree AST, as a loader can
 * @returns {string[]} each hook call, in order
 */
const trace = (source, preparsed) => {
	const parser = new JavascriptParser("auto");
	/** @type {string[]} */
	const calls = [];
	/**
	 * @template T
	 * @template R
	 * @param {string} name the hook's name
	 * @param {SyncBailHook<T, R>} hook the hook
	 */
	const tapHook = (name, hook) => {
		const waterfall = hook.constructor.name.includes("Waterfall");
		// which arguments of the call the object tap saw as nodes
		/** @type {boolean[]} */
		let nodes = [];
		hook.tap({ name: "trace" }, (...args) => {
			nodes = args.map((a) => describeValue(a).includes("@"));
			calls.push(`${name}(${args.map(describeValue)})`);
			return /** @type {R} */ (waterfall ? args[0] : undefined);
		});
		if (waterfall) return;
		/** @type {SyncBailHook<T, R> & PathTaps<T, R>} */ (hook).tap(
			{ name: "trace-path", path: true },
			(/** @type {JavascriptNodeReader} */ reader, ...args) => {
				const described = args.map((value, i) =>
					nodes[i] && typeof value === "number"
						? `${reader.type(value)}@${reader.start(value)}-${reader.end(value)}`
						: describeValue(value)
				);
				calls.push(`${name}#(${described})`);
				return /** @type {R} */ (undefined);
			}
		);
	};
	const names = namesIn(source);
	for (const [name, hook] of Object.entries(parser.hooks)) {
		if (hook instanceof HookMap) {
			for (const key of TYPE_KEYED.has(name) ? TYPES : names) {
				tapHook(`${name}.${key}`, /** @type {TracedHook} */ (hook.for(key)));
			}
		} else if (!name.startsWith("evaluate")) {
			tapHook(name, /** @type {TracedHook} */ (hook));
		}
	}
	parser.parse(
		preparsed ? preparsedAst(source) : source,
		/** @type {ParserState} */ ({ source })
	);
	return calls;
};

/**
 * Parses a source with a few hooks tapped, so the walk keeps its fast paths,
 * and evaluates each call's arguments and each `if` test.
 * @param {string} source the source
 * @param {boolean} preparsed whether to pass it as an ESTree AST, as a loader can
 * @param {boolean} strictOutput whether the output is strict ESM
 * @returns {string[]} each evaluation and member chain, in order
 */
const evaluations = (source, preparsed, strictOutput) => {
	const parser = new JavascriptParser("auto");
	const { hooks } = parser;
	/** @type {string[]} */
	const results = [];
	/**
	 * Evaluates an expression, as `ConstPlugin` does a test to fold it.
	 * @param {Node} expression an expression
	 * @returns {boolean | undefined} its value, when it evaluates to a boolean
	 */
	const evaluate = (expression) => {
		const evaluated = parser.evaluateExpression(
			/** @type {Expression} */ (expression)
		);
		const { identifier, range } = evaluated;
		const bool = evaluated.asBool();
		results.push(
			JSON.stringify([
				evaluated.type,
				evaluated.isCompileTimeValue()
					? String(evaluated.asCompileTimeValue())
					: 0,
				bool,
				evaluated.asString(),
				identifier === undefined ? 0 : String(identifier),
				evaluated.couldHaveSideEffects(),
				range === undefined ? 0 : range
			])
		);
		return typeof bool === "boolean" ? bool : undefined;
	};
	/**
	 * @param {CallExpression} call a call a tap got
	 */
	const evaluateArguments = (call) => {
		for (const argument of call.arguments) evaluate(argument);
	};
	hooks.statementIf.tap("evaluate", (statement) => evaluate(statement.test));
	hooks.expressionConditionalOperator.tap("evaluate", (expression) =>
		evaluate(expression.test)
	);
	hooks.expressionLogicalOperator.tap("evaluate", (expression) => {
		const bool = evaluate(expression.left);
		if (bool === undefined) return;
		return expression.operator === "&&" ? bool : !bool;
	});
	// a guard for every comparison, as an import's presence check makes one
	hooks.collectGuards.tap("evaluate", (expression) =>
		expression.type === "BinaryExpression"
			? { consequent: {}, alternate: {} }
			: undefined
	);
	hooks.canRename.for("b").tap("evaluate", () => true);
	hooks.rename.for("b").tap("evaluate", (expression) => {
		results.push(`rename ${describeValue(expression)}`);
		return true;
	});
	hooks.isPure.for("Literal").tap("evaluate", () => true);
	hooks.statement.tap("evaluate", (statement) => {
		results.push(`@${parser.getAttachedCommentsStart(statement)}`);
	});
	hooks.collectDestructuringAssignmentProperties.tap(
		"evaluate",
		(expression) => expression.type === "CallExpression" || undefined
	);
	for (const key of namesIn(source)) {
		hooks.call.for(key).tap("evaluate", (expression) => {
			const [start] = /** @type {[number, number]} */ (expression.range);
			results.push(
				String(parser.isStatementLevelExpression(expression)),
				String(parser.isAsiPosition(start)),
				String((parser.state.guardStack || []).length),
				...expression.arguments.map((argument) =>
					String(parser.isPure(/** @type {Expression} */ (argument), start))
				)
			);
			const names = parser.destructuringAssignmentPropertiesFor(expression);
			if (names !== undefined) {
				results.push(`{${[...names].map((name) => name.id)}}`);
			}
			evaluateArguments(expression);
		});
		hooks.callMemberChain.for(key).tap("evaluate", (expression, members) => {
			results.push(`${key}.${members}()`);
			evaluateArguments(expression);
		});
		hooks.expressionMemberChain.for(key).tap("evaluate", (_, members) => {
			results.push(`${key}.${members}`);
		});
	}
	const compilation = {
		options: { optimization: {}, output: {} },
		runtimeTemplate: { isModule: () => true }
	};
	parser.parse(
		preparsed ? preparsedAst(source) : source,
		/** @type {ParserState} */ (
			strictOutput ? { source, compilation } : { source }
		)
	);
	return results;
};

/**
 * @param {() => string[]} run a run
 * @returns {string[]} what it recorded, or the error it threw
 */
const recorded = (run) => {
	try {
		return run();
	} catch (err) {
		return [`throws ${/** @type {Error} */ (err).message}`];
	}
};

/**
 * @param {string[]} expected what a run over the source recorded
 * @param {string[]} actual what a run over its objects recorded
 * @param {string} what what is compared
 * @returns {Report[]} where the two first part
 */
const partingReports = (expected, actual, what) => {
	const length = Math.max(expected.length, actual.length);
	for (let at = 0; at < length; at++) {
		if (expected[at] !== actual[at]) {
			return [
				{
					relation: "readings",
					what,
					repro: `    ${expected[at]}\n      -> ${actual[at]}`
				}
			];
		}
	}
	return [];
};

/**
 * Whether the parser calls the same hooks and evaluates the same for a source
 * and for the ESTree objects a loader hands it.
 * @param {string} source the source
 * @returns {Report[]} where the two part
 */
const preparsedReports = (source) => [
	...partingReports(
		recorded(() => trace(source, false)),
		recorded(() => trace(source, true)),
		"calls other hooks for a preparsed AST"
	),
	...[false, true].flatMap((strictOutput) =>
		partingReports(
			recorded(() => evaluations(source, false, strictOutput)),
			recorded(() => evaluations(source, true, strictOutput)),
			"evaluates a preparsed AST otherwise"
		)
	)
];

/** @type {(EstreeObjectOptions | undefined)[]} */
const OBJECT_OPTIONS = [
	undefined,
	{ ranges: true, locations: true },
	{ ecmaVersion: 2015 }
];

/**
 * Whether a program's objects write the same tree unread, once read, and as
 * plain copies, the tree they came from kept or let go.
 * @param {string} source the source
 * @param {"module" | "script"} sourceType what it is read as
 * @returns {Report[]} what writes another
 */
const objectReports = (source, sourceType) => {
	/**
	 * @param {EstreeObjectOptions=} options what the objects hold
	 * @returns {Program} the program's objects, nothing of them read
	 */
	const objects = (options) =>
		/** @type {Program} */ (
			toEstreeObject(
				parseProgram(source, 0, {
					sourceType,
					allowReturnOutsideFunction: sourceType === "script"
				}),
				options
			)
		);
	/**
	 * @param {Program} program a program's objects
	 * @returns {string} the tree written from them, as its objects' JSON
	 */
	const written = (program) =>
		plainText(
			toEstreeObject(fromEstreeObject(program, source), { ranges: true })
		);
	/** @type {Report[]} */
	const reports = [];
	for (const options of OBJECT_OPTIONS) {
		const program = objects(options);
		const unread = written(program);
		parseProgram("a");
		const released = written(program);
		const copied = written(
			/** @type {Program} */ (
				/** @type {AstValue} */ (
					copyOf(
						/** @type {EstreeSource} */ (
							/** @type {AstValue} */ (objects(options))
						)
					)
				)
			)
		);
		for (const [what, text] of [
			["once its tree is let go", released],
			["as plain copies", copied]
		]) {
			if (text === unread) continue;
			let at = 0;
			while (text[at] === unread[at]) at++;
			reports.push({
				relation: "readings",
				what: `writes another tree ${what}`,
				repro: `    ${unread.slice(at - 40, at + 40)}\n      -> ${text.slice(at - 40, at + 40)}`
			});
		}
	}
	return reports;
};

module.exports = { objectReports, preparsedReports };
