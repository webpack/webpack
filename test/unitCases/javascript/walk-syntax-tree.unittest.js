"use strict";

const fs = require("fs");
const path = require("path");
const { HookMap } = require("tapable");
const JavascriptParser = require("../../../lib/javascript/JavascriptParser");
const { parseProgram, toEstreeObject } =
	require("../../../lib/javascript/syntax").parser;
const { fixture } = require("../../helpers/fixture");

/** @import { CallExpression, Expression, Node } from "estree" */
/** @import { JavascriptNodeReader } from "../../../lib/javascript/JavascriptParser.js" */
/** @import { CollectedComment } from "../../../lib/javascript/syntax-parser.js" */
/** @import { ParserState, PreparsedAst } from "../../../lib/module/Parser.js" */
/** @typedef {import("tapable").SyncBailHook<T, R>} SyncBailHook @template T @template R */
/** @typedef {import("../../../lib/javascript/JavascriptParser").PathTaps<T, R>} PathTaps @template T @template R */
/** @typedef {JavascriptParser["hooks"]} ParserHooks */
/** @typedef {{ [K in keyof ParserHooks]: ParserHooks[K] extends HookMap<infer H> ? H : ParserHooks[K] }[keyof ParserHooks]} ParserHook each hook of the parser, a HookMap's by its hooks */
/** @typedef {SyncBailHook<Parameters<ParserHook["call"]>[number][], ReturnType<ParserHook["call"]>>} TracedHook any of them, taking any of their arguments */

const ROOT = path.resolve(__dirname, "../../..");

// names the HookMaps are tapped for: free variables, members and node types
const KEYS = `
	require module exports define this import.meta Object Object.defineProperty Array
	Symbol console process undefined __webpack_require__ fn a b x Identifier
	MemberExpression CallExpression NewExpression ConditionalExpression LogicalExpression
	BinaryExpression UnaryExpression TemplateLiteral TaggedTemplateExpression Literal
	ArrayExpression ChainExpression MetaProperty ThisExpression VariableDeclaration
	FunctionDeclaration ClassDeclaration ImportDeclaration ExportNamedDeclaration
`
	.trim()
	.split(/\s+/);

/**
 * Describes a hook argument the same way for both inputs.
 * @template T
 * @param {T} value the argument
 * @returns {string} its description
 */
const describeValue = (value) => {
	if (value !== null && typeof value === "object") {
		const node = /** @type {{ type?: string, range?: [number, number] }} */ (
			value
		);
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
	for (const [name, hook] of Object.entries(parser.hooks)) {
		if (hook instanceof HookMap) {
			for (const key of KEYS) {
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
	for (const key of KEYS) {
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
 * @param {string} directory a directory under the repository
 * @returns {string[]} the `.js` files in it, recursively
 */
const filesIn = (directory) =>
	fs
		.readdirSync(path.join(ROOT, directory), { withFileTypes: true })
		.flatMap((entry) => {
			const file = path.join(directory, entry.name);
			if (entry.isDirectory()) return filesIn(file);
			return entry.name.endsWith(".js") ? [file] : [];
		});

/**
 * Expects a run to give the same, or to throw the same, for a source and its AST.
 * @param {(preparsed: boolean) => string[]} run the run
 * @returns {void}
 */
const expectSameRuns = (run) => {
	/** @type {string[]} */
	let expected;
	try {
		expected = run(false);
	} catch (err) {
		expect(() => run(true)).toThrow(/** @type {Error} */ (err).message);
		return;
	}
	expect(run(true)).toEqual(expected);
};

// The snippets hold expressions the evaluation reads by id, each passed to a tapped call.
describe("walk the syntax tree", () => {
	it.each(
		/** @type {[string, () => string][]} */ ([
			...["lib/javascript", "lib/dependencies", "test/cases/parsing"]
				.flatMap(filesIn)
				.map((file) => [
					file,
					() => fs.readFileSync(path.join(ROOT, file), "utf8")
				]),
			...Array.from({ length: 31 }, (_, i) => [
				`snippet ${i}`,
				() =>
					fixture(
						"javascript",
						`walk-syntax-tree-snippets${i === 0 ? "" : `-${i + 1}`}`
					)
			])
		])
	)(
		"should call the same hooks and evaluate the same for a preparsed AST of %s",
		(_name, read) => {
			const source = read();
			expectSameRuns((preparsed) => trace(source, preparsed));
			for (const strictOutput of [false, true]) {
				expectSameRuns((preparsed) =>
					evaluations(source, preparsed, strictOutput)
				);
			}
		}
	);
});
