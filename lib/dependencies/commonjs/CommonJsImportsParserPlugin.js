/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const BasicEvaluatedExpression = require("../../javascript/BasicEvaluatedExpression");
const {
	evaluateRequest,
	evaluateToString,
	expressionIsUnsupported,
	toConstantDependency
} = require("../../javascript/JavascriptParserHelpers");
const { Field, Flag, NodeType, Part } =
	require("../../javascript/syntax").parser;
const RuntimeGlobals = require("../../runtime/RuntimeGlobals");

const memoize = require("../../util/memoize");
const LocalModuleDependency = require("../amd/LocalModuleDependency");
const { getLocalModule } = require("../amd/LocalModulesHelpers");
const ContextDependencyHelpers = require("../context/ContextDependencyHelpers");
const ConstDependency = require("../core/ConstDependency");
const ESMImportGuard = require("../esm/ESMImportGuard");
const traverseDestructuringAssignmentProperties = require("../helpers/traverseDestructuringAssignmentProperties");
const walkConditionalRequest = require("../helpers/walkConditionalRequest");
const CommonJsFullRequireDependency = require("./CommonJsFullRequireDependency");
const CommonJsRequireContextDependency = require("./CommonJsRequireContextDependency");
const CommonJsRequireDependency = require("./CommonJsRequireDependency");
const RequireHeaderDependency = require("./RequireHeaderDependency");
const RequireResolveContextDependency = require("./RequireResolveContextDependency");
const RequireResolveDependency = require("./RequireResolveDependency");
const RequireResolveHeaderDependency = require("./RequireResolveHeaderDependency");

const getUnsupportedFeatureWarning = memoize(() =>
	require("../../errors/UnsupportedFeatureWarning")
);

const getCommentCompilationWarning = memoize(() =>
	require("../../errors/CommentCompilationWarning")
);

/** @import { CallExpression, Expression, NewExpression } from "estree" */
/**
 * @import {
 * 	JavascriptParserOptions
 * } from "../../../declarations/WebpackOptions.js"
 */
/** @import { ReferencedSpecifiers } from "../../graph/Dependency.js" */
/** @import { HelperTap } from "../../javascript/JavascriptParserHelpers.js" */
/**
 * @import JavascriptParser, {
 * 	Range,
 * 	Members,
 * 	CalleeMembers,
 * 	JavascriptNodeReader, Tag
 * } from "../../javascript/JavascriptParser.js"
 */

/**
 * Defines the common js import settings type used by this module.
 * @typedef {object} CommonJsImportSettings
 * @property {string=} name
 * @property {string} context
 */

/**
 * Per-`const NAME = require(LITERAL)` binding state used to forward
 * member-access references on `NAME` to the `CommonJsRequireDependency`
 * created for the `require()` call.
 * @typedef {object} RequireBindingData
 * @property {string} request request passed to `require()`
 * @property {ReferencedSpecifiers | null} referencedExports mutable list, pushed to as `NAME.x.y` accesses are walked; null means the whole namespace is used. Separate from `dep` so a deferred require (walked after accesses on `NAME`) still collects them; becomes the dep's shared list on creation.
 * @property {InstanceType<typeof CommonJsRequireDependency> | null} dep dependency for the `require()` call, null until the `require()` is walked; kept so a later whole-namespace use can null its list directly
 */

/** @type {Tag<RequireBindingData>} */
const REQUIRE_BINDING_TAG = Symbol(
	"CommonJsImportsParserPlugin require binding"
);

const PLUGIN_NAME = "CommonJsImportsParserPlugin";

/**
 * Walks a conditional request argument read by id as its evaluation folds it,
 * giving each option the range of its own request.
 * @param {JavascriptParser} parser the parser
 * @param {JavascriptNodeReader} path the reader of its nodes
 * @param {number} expression the request argument
 * @param {BasicEvaluatedExpression[]} options the argument's options
 * @returns {void}
 */
const walkConditionalRequestNode = (parser, path, expression, options) => {
	/** @type {Range[]} */
	const requests = [];
	walkConditionalRequest(parser, path, expression, requests);
	// An option's range spans what folded it, as a constant test, so each
	// request replaces only its own node.
	for (let i = 0; i < options.length; i++) {
		options[i].setRange(requests[i]);
	}
};

/**
 * Checks whether a node is a require call expression.
 * @param {JavascriptNodeReader} path the path
 * @param {number} node the node
 * @returns {boolean} true, when the node is `require(...)` or `module.require(...)`
 */
const isRequireCallNode = (path, node) => {
	if (path.type(node) !== NodeType.CallExpression) return false;
	const callee = path.field(0, Field.callee, node);
	const type = path.type(callee);
	if (type === NodeType.Identifier) {
		return path.name(callee) === "require";
	}
	if (type === NodeType.MemberExpression && !path.flag(Flag.computed, callee)) {
		const object = path.field(0, Field.object, callee);
		const property = path.field(0, Field.property, callee);
		return (
			path.type(object) === NodeType.Identifier &&
			path.name(object) === "module" &&
			path.type(property) === NodeType.Identifier &&
			path.name(property) === "require"
		);
	}
	return false;
};

/**
 * Gets require referenced exports from destructuring.
 * @param {JavascriptParser} parser parser
 * @param {number} expr expression, its id in the tree walk
 * @returns {ReferencedSpecifiers | null} referenced exports from destructuring
 */
const getRequireReferencedExportsFromDestructuring = (parser, expr) => {
	const referencedPropertiesInDestructuring =
		parser.destructuringAssignmentPropertiesFor(expr);
	if (!referencedPropertiesInDestructuring) return null;

	/** @type {ReferencedSpecifiers} */
	const referencedExports = [];
	traverseDestructuringAssignmentProperties(
		referencedPropertiesInDestructuring,
		(stack) => referencedExports.push(stack.map((p) => p.id))
	);
	return referencedExports;
};

/**
 * `require` read as a value: a `{ path: true }` tap passes the path and the
 * expression's id; the expression's object is deprecated.
 * @typedef {{ (path: JavascriptNodeReader, node: number): boolean, (expression: Expression): boolean }} RequireAsExpressionHandler
 */

/**
 * A `require(...)` call: a `{ path: true }` tap passes the path and the call's
 * id; the call's object is deprecated.
 * @typedef {{ (path: JavascriptNodeReader, node: number): boolean | void, (expression: CallExpression | NewExpression): boolean | void }} RequireCallHandler
 */

/**
 * A `require.resolve(...)` call: a `{ path: true }` tap passes the path, the
 * call's id and `weak`; the call's object and `weak` are deprecated.
 * @typedef {{ (path: JavascriptNodeReader, node: number, weak: boolean): boolean | void, (expression: CallExpression, weak: boolean): boolean | void }} ProcessResolveHandler
 */

/**
 * Creates a require cache dependency, for an object tap or a `{ path: true }` tap.
 * @param {JavascriptParser} parser parser
 * @returns {HelperTap<true>} handler
 */
const createRequireCacheDependency = (parser) =>
	toConstantDependency(parser, RuntimeGlobals.moduleCache, [
		RuntimeGlobals.moduleCache,
		RuntimeGlobals.moduleId,
		RuntimeGlobals.moduleLoaded
	]);

/**
 * Creates the handler of `require` read as a value, by the fields it reads.
 * @param {JavascriptParser} parser parser
 * @param {JavascriptParserOptions} options options
 * @param {() => undefined | string} getContext context accessor
 * @returns {(expr: number, range: Range) => boolean} handler, taking the expression's id in the tree walk
 */
const createRequireAsExpression =
	(parser, options, getContext) => (expr, range) => {
		const dep = new CommonJsRequireContextDependency(
			{
				request: /** @type {string} */ (options.unknownContextRequest),
				recursive: /** @type {boolean} */ (options.unknownContextRecursive),
				regExp: /** @type {RegExp} */ (options.unknownContextRegExp),
				mode: "sync"
			},
			range,
			undefined,
			parser.scope.inShorthand,
			getContext()
		);
		dep.critical =
			options.unknownContextCritical &&
			"require function is used in a way in which dependencies cannot be statically extracted";
		dep.loc = parser.getLocation(expr);
		dep.optional = Boolean(parser.scope.inTry);
		parser.state.current.addDependency(dep);
		return true;
	};

/**
 * Creates a require as expression handler, for a `{ path: true }` tap.
 * @param {JavascriptParser} parser parser
 * @param {JavascriptParserOptions} options options
 * @param {() => undefined | string} getContext context accessor
 * @returns {RequireAsExpressionHandler} handler, taking the path and the expression's id
 */
const createRequireAsExpressionHandler = (parser, options, getContext) => {
	const requireAsExpression = createRequireAsExpression(
		parser,
		options,
		getContext
	);
	/**
	 * Handles `require` read as a value, by id.
	 * @overload
	 * @param {JavascriptNodeReader} path the reader of the expression's nodes
	 * @param {number} node the expression
	 * @returns {boolean} true
	 */
	/**
	 * Handles `require` read as a value.
	 * @deprecated pass the path and the expression's id, as a `{ path: true }` tap gets them
	 * @overload
	 * @param {Expression} expression the expression
	 * @returns {boolean} true
	 */
	/**
	 * Handles `require` read as a value.
	 * @param {JavascriptNodeReader | Expression} expressionOrPath the path, or the expression
	 * @param {number=} node the expression's id, with a path
	 * @returns {boolean} true
	 */
	function requireAsExpressionHandler(expressionOrPath, node) {
		if (typeof node === "number") {
			const path = /** @type {JavascriptNodeReader} */ (expressionOrPath);
			return requireAsExpression(node, path.range(node));
		}
		// TODO in the next major release: remove the ESTree object overload
		return parser._withNodeIds(
			1,
			/** @type {Expression} */ (expressionOrPath),
			null,
			null,
			(path, node) => requireAsExpression(node, path.range(node))
		);
	}
	return requireAsExpressionHandler;
};

/**
 * A `require(...)` or `new require(...)` call, by the fields the handler reads: the
 * call is its id in the tree walk; `walkTests` walks the tests of a conditional
 * argument, giving its options their requests' ranges.
 * @typedef {(expr: number, range: Range, calleeRange: Range, argumentCount: number, argument: number | undefined, walkTests: (options: BasicEvaluatedExpression[]) => void, callNew: boolean) => (boolean | void)} RequireCall
 */

/**
 * Creates the handler of a require call, by the fields it reads.
 * @param {JavascriptParser} parser parser
 * @param {JavascriptParserOptions} options options
 * @param {() => undefined | string} getContext context accessor
 * @param {Map<number, RequireBindingData>=} requireBindingData per-parser `const NAME = require(LITERAL)` binding state; only the free-`require` plugin populates it
 * @returns {RequireCall} handler
 */
const createRequireCall = (parser, options, getContext, requireBindingData) => {
	/**
	 * Process require item.
	 * @param {number} expr expression, its id in the tree walk
	 * @param {Range} range its range
	 * @param {BasicEvaluatedExpression} param param
	 * @param {boolean=} allowEvaluationOnly when false (conditional require), keep full namespace use
	 * @returns {CommonJsRequireDependency | undefined} created dependency when handled
	 */
	const processRequireItem = (
		expr,
		range,
		param,
		allowEvaluationOnly = true
	) => {
		if (param.isString()) {
			let referencedExports = getRequireReferencedExportsFromDestructuring(
				parser,
				expr
			);
			const binding = requireBindingData && requireBindingData.get(expr);
			if (binding && !referencedExports) {
				// `const NAME = require(LITERAL)` - let later member-access walks
				// on `NAME` populate the dependency's referenced exports.
				referencedExports = binding.referencedExports;
			} else if (
				allowEvaluationOnly &&
				referencedExports === null &&
				!binding &&
				parser.isStatementLevelExpression(expr)
			) {
				// Bare `require(...)` as a statement: result discarded -> evaluation only.
				referencedExports = [];
			}
			const dep = new CommonJsRequireDependency(
				/** @type {string} */ (param.string),
				/** @type {Range} */ (param.range),
				getContext(),
				referencedExports,
				range
			);
			if (binding) binding.dep = dep;
			dep.asiSafe = !parser.isAsiPosition(range[0]);
			dep.loc = parser.getLocation(expr);
			dep.optional = Boolean(parser.scope.inTry);
			parser.state.current.addDependency(dep);
			ESMImportGuard.attachDependencyGuards(parser, dep);
			return dep;
		}
	};
	/**
	 * Process require context.
	 * @param {number} expr expression, its id in the tree walk
	 * @param {Range} range its range
	 * @param {BasicEvaluatedExpression} param param
	 * @returns {boolean | void} true when handled
	 */
	const processRequireContext = (expr, range, param) => {
		const referencedExports = getRequireReferencedExportsFromDestructuring(
			parser,
			expr
		);
		const dep = ContextDependencyHelpers.create(
			CommonJsRequireContextDependency,
			range,
			param,
			expr,
			options,
			{
				category: "commonjs",
				referencedExports
			},
			parser,
			undefined,
			getContext()
		);
		if (!dep) return;
		dep.loc = parser.getLocation(expr);
		dep.optional = Boolean(parser.scope.inTry);
		parser.state.current.addDependency(dep);
		return true;
	};

	/**
	 * Process the module id of a non-string branch of `require(a ? b : c)`.
	 * @param {number} expr expression, its id in the tree walk
	 * @param {BasicEvaluatedExpression} param the branch
	 * @returns {void}
	 */
	const processRequireResolveContext = (expr, param) => {
		const dep = ContextDependencyHelpers.create(
			RequireResolveContextDependency,
			/** @type {Range} */ (param.range),
			param,
			expr,
			options,
			{ category: "commonjs", mode: "sync" },
			parser,
			getContext()
		);
		if (!dep) return;
		dep.loc = parser.getLocation(expr);
		dep.optional = Boolean(parser.scope.inTry);
		parser.state.current.addDependency(dep);
	};

	return (
		expr,
		range,
		calleeRange,
		argumentCount,
		argument,
		walkTests,
		callNew
	) => {
		if (options.commonjsMagicComments) {
			const { options: requireOptions, errors: commentErrors } =
				parser.parseCommentOptions(range);

			for (const e of commentErrors || []) {
				const { comment } = e;
				parser.state.module.addWarning(
					new (getCommentCompilationWarning())(
						`Compilation error while processing magic comment(-s): /*${comment.value}*/: ${e.message}`,
						parser.getLocation(comment)
					)
				);
			}
			if (requireOptions && requireOptions.webpackIgnore !== undefined) {
				if (typeof requireOptions.webpackIgnore !== "boolean") {
					parser.state.module.addWarning(
						new (getUnsupportedFeatureWarning())(
							`\`webpackIgnore\` expected a boolean, but received: ${String(
								requireOptions.webpackIgnore
							)}.`,
							parser.getLocation(expr)
						)
					);
				} else if (requireOptions.webpackIgnore) {
					// Do not instrument `require()` if `webpackIgnore` is `true`
					return true;
				}
			}
		}

		if (argumentCount !== 1) return;
		const param = evaluateRequest(parser, /** @type {number} */ (argument));
		const localModule = param.isString()
			? getLocalModule(parser.state, /** @type {string} */ (param.string))
			: null;
		// With no string branch the whole argument goes to one context below. With
		// one, each branch resolves on its own, so no branch text is walked after a
		// replacement overwrote it: to its module id or to `context.resolve(branch)`.
		if (
			param.isConditional()
				? /** @type {BasicEvaluatedExpression[]} */ (param.options).some((p) =>
						p.isString()
					)
				: param.isString() && param.couldHaveSideEffects() && !localModule
		) {
			const options = param.isConditional()
				? /** @type {BasicEvaluatedExpression[]} */ (param.options)
				: [param];
			// Walking the tests clears the tag data `getContext` reads.
			const tagData = parser.currentTagData;
			walkTests(options);
			parser.currentTagData = tagData;
			for (const p of options) {
				// Shared valueRange across branches: never mark evaluation-only.
				if (processRequireItem(expr, range, p, false) === undefined) {
					processRequireResolveContext(expr, p);
				}
			}
			const dep = new RequireHeaderDependency(calleeRange);
			dep.loc = parser.getLocation(expr);
			parser.state.module.addPresentationalDependency(dep);
			return true;
		}
		if (localModule) {
			localModule.flagUsed();
			// `require(request)` becomes `((request, module))`, so the request's
			// side effects still run.
			const keepRequest = !callNew && param.couldHaveSideEffects();
			if (keepRequest) {
				const [argumentStart, argumentEnd] = /** @type {Range} */ (param.range);
				walkTests([param]);
				const loc = parser.getLocation(expr);
				// The request's range leaves out its own parentheses, a trailing comma
				// and a grouped callee's, so both sides are rewritten whole.
				const open = new ConstDependency(
					parser.isAsiPosition(range[0]) ? ";(" : "(",
					[range[0], argumentStart]
				);
				open.loc = loc;
				parser.state.module.addPresentationalDependency(open);
				const close = new ConstDependency(")", [argumentEnd, range[1]]);
				close.loc = loc;
				parser.state.module.addPresentationalDependency(close);
			}
			const dep = new LocalModuleDependency(
				localModule,
				keepRequest ? /** @type {Range} */ (param.range) : range,
				callNew
			);
			dep.loc = parser.getLocation(expr);
			parser.state.module.addPresentationalDependency(dep);
		} else {
			const requireDep = processRequireItem(expr, range, param);
			if (requireDep === undefined) {
				processRequireContext(expr, range, param);
			} else {
				requireDep._canConcatenate = true;
				// concatenation replaces the whole NewExpression; the template
				// reapplies the `new` return-value rule
				requireDep.callNew = callNew;
				const dep = new RequireHeaderDependency(calleeRange, requireDep);
				dep.loc = parser.getLocation(expr);
				parser.state.module.addPresentationalDependency(dep);
			}
		}
		return true;
	};
};

/**
 * Creates a require call handler, for a `{ path: true }` tap.
 * @param {JavascriptParser} parser parser
 * @param {JavascriptParserOptions} options options
 * @param {() => undefined | string} getContext context accessor
 * @param {Map<number, RequireBindingData>=} requireBindingData per-parser `const NAME = require(LITERAL)` binding state; only the free-`require` plugin populates it
 * @returns {(callNew: boolean) => RequireCallHandler} handler factory, taking whether require is called with new
 */
const createRequireCallHandler = (
	parser,
	options,
	getContext,
	requireBindingData
) => {
	const requireCall = createRequireCall(
		parser,
		options,
		getContext,
		requireBindingData
	);
	/**
	 * Handles a require call read by id.
	 * @param {JavascriptNodeReader} path the reader of the call's nodes
	 * @param {number} node the call
	 * @param {boolean} callNew true, when require is called with new
	 * @returns {boolean | void} true when handled
	 */
	const requireCallByPath = (path, node, callNew) => {
		const argumentCount = path.fieldCount(Field.arguments, node);
		return requireCall(
			node,
			path.range(node),
			path.range(path.field(0, Field.callee, node)),
			argumentCount,
			argumentCount === 1 ? path.field(0, Field.arguments, node) : undefined,
			(options) =>
				walkConditionalRequestNode(
					parser,
					path,
					path.field(0, Field.arguments, node),
					options
				),
			callNew
		);
	};
	/**
	 * Creates the handler of a require call.
	 * @param {boolean} callNew true, when require is called with new
	 * @returns {RequireCallHandler} handler, taking the path and the call's id
	 */
	const createHandler = (callNew) => {
		/**
		 * Handles a require call, by id.
		 * @overload
		 * @param {JavascriptNodeReader} path the reader of the call's nodes
		 * @param {number} node the call
		 * @returns {boolean | void} true when handled
		 */
		/**
		 * Handles a require call.
		 * @deprecated pass the path and the call's id, as a `{ path: true }` tap gets them
		 * @overload
		 * @param {CallExpression | NewExpression} expression the call
		 * @returns {boolean | void} true when handled
		 */
		/**
		 * Handles a require call.
		 * @param {JavascriptNodeReader | CallExpression | NewExpression} expressionOrPath the path, or the call
		 * @param {number=} node the call's id, with a path
		 * @returns {boolean | void} true when handled
		 */
		function requireCallHandler(expressionOrPath, node) {
			if (typeof node === "number") {
				return requireCallByPath(
					/** @type {JavascriptNodeReader} */ (expressionOrPath),
					node,
					callNew
				);
			}
			// TODO in the next major release: remove the ESTree object overload
			return parser._withNodeIds(
				1,
				/** @type {CallExpression | NewExpression} */ (expressionOrPath),
				null,
				null,
				(path, node) => requireCallByPath(path, node, callNew)
			);
		}
		return requireCallHandler;
	};
	return createHandler;
};

/**
 * A `require.resolve(...)` call, by the fields the handler reads: the call is its
 * id in the tree walk; `walkTests` walks the tests of a conditional argument,
 * giving its options their requests' ranges.
 * @typedef {(expr: number, range: Range, argumentCount: number, argument: number, argumentRange: Range, walkTests: (options: BasicEvaluatedExpression[]) => void, weak: boolean) => (boolean | void)} ResolveCall
 */

/**
 * Creates the handler of a resolve call, by the fields it reads.
 * @param {JavascriptParser} parser parser
 * @param {JavascriptParserOptions} options options
 * @param {() => undefined | string} getContext context accessor
 * @returns {ResolveCall} handler
 */
const createProcessResolve = (parser, options, getContext) => {
	/**
	 * Process resolve item.
	 * @param {number} expr call expression, its id in the tree walk
	 * @param {BasicEvaluatedExpression} param param
	 * @param {boolean} weak weak
	 * @returns {boolean | void} true when handled
	 */
	const processResolveItem = (expr, param, weak) => {
		if (param.isString()) {
			const dep = new RequireResolveDependency(
				/** @type {string} */ (param.string),
				/** @type {Range} */ (param.range),
				getContext()
			);
			dep.loc = parser.getLocation(expr);
			dep.optional = Boolean(parser.scope.inTry);
			dep.weak = weak;
			parser.state.current.addDependency(dep);
			return true;
		}
	};
	/**
	 * Process resolve context.
	 * @param {number} expr call expression, its id in the tree walk
	 * @param {BasicEvaluatedExpression} param param
	 * @param {boolean} weak weak
	 * @returns {boolean | void} true when handled
	 */
	const processResolveContext = (expr, param, weak) => {
		const dep = ContextDependencyHelpers.create(
			RequireResolveContextDependency,
			/** @type {Range} */ (param.range),
			param,
			expr,
			options,
			{
				category: "commonjs",
				mode: weak ? "weak" : "sync"
			},
			parser,
			getContext()
		);
		if (!dep) return;
		dep.loc = parser.getLocation(expr);
		dep.optional = Boolean(parser.scope.inTry);
		parser.state.current.addDependency(dep);
		return true;
	};

	return (
		expr,
		range,
		argumentCount,
		argument,
		argumentRange,
		walkTests,
		weak
	) => {
		if (!weak && options.commonjsMagicComments) {
			const { options: requireOptions, errors: commentErrors } =
				parser.parseCommentOptions(range);

			for (const e of commentErrors || []) {
				const { comment } = e;
				parser.state.module.addWarning(
					new (getCommentCompilationWarning())(
						`Compilation error while processing magic comment(-s): /*${comment.value}*/: ${e.message}`,
						parser.getLocation(comment)
					)
				);
			}
			if (requireOptions && requireOptions.webpackIgnore !== undefined) {
				if (typeof requireOptions.webpackIgnore !== "boolean") {
					parser.state.module.addWarning(
						new (getUnsupportedFeatureWarning())(
							`\`webpackIgnore\` expected a boolean, but received: ${String(
								requireOptions.webpackIgnore
							)}.`,
							parser.getLocation(expr)
						)
					);
				} else if (requireOptions.webpackIgnore) {
					// Do not instrument `require()` if `webpackIgnore` is `true`
					return true;
				}
			}
		}

		if (argumentCount !== 1) return;
		const param = evaluateRequest(parser, argument);
		const header = new RequireResolveHeaderDependency([
			range[0],
			argumentRange[0]
		]);
		header.loc = parser.getLocation(expr);
		parser.state.module.addPresentationalDependency(header);
		// A parenthesized expression cannot retain the call's trailing comma.
		const closing = new ConstDependency(")", [argumentRange[1], range[1]]);
		closing.loc = parser.getLocation(expr);
		parser.state.module.addPresentationalDependency(closing);
		if (
			param.isConditional() ||
			(param.isString() && param.couldHaveSideEffects())
		) {
			const options = param.isConditional()
				? /** @type {BasicEvaluatedExpression[]} */ (param.options)
				: [param];
			const tagData = parser.currentTagData;
			walkTests(options);
			parser.currentTagData = tagData;
			for (const option of options) {
				const result = processResolveItem(expr, option, weak);
				if (result === undefined) {
					processResolveContext(expr, option, weak);
				}
			}
			return true;
		}
		const result = processResolveItem(expr, param, weak);
		if (result === undefined) {
			processResolveContext(expr, param, weak);
		}
		return true;
	};
};

/**
 * Creates a process resolve handler, for a `{ path: true }` tap.
 * @param {JavascriptParser} parser parser
 * @param {JavascriptParserOptions} options options
 * @param {() => undefined | string} getContext context accessor
 * @returns {ProcessResolveHandler} resolver, taking the path, the call's id and `weak`
 */
const createProcessResolveHandler = (parser, options, getContext) => {
	const processResolve = createProcessResolve(parser, options, getContext);
	/**
	 * Handles a resolve call read by id.
	 * @param {JavascriptNodeReader} path the reader of the call's nodes
	 * @param {number} node the call
	 * @param {boolean} weak weak
	 * @returns {boolean | void} true when handled
	 */
	const processResolveByPath = (path, node, weak) => {
		const argumentCount = path.fieldCount(Field.arguments, node);
		const argument =
			argumentCount === 1 ? path.field(0, Field.arguments, node) : 0;
		return processResolve(
			node,
			path.range(node),
			argumentCount,
			argument,
			path.range(argument === 0 ? node : argument),
			(options) => walkConditionalRequestNode(parser, path, argument, options),
			weak
		);
	};
	/**
	 * Handles a resolve call, by id.
	 * @overload
	 * @param {JavascriptNodeReader} path the reader of the call's nodes
	 * @param {number} node the call
	 * @param {boolean} weak weak
	 * @returns {boolean | void} true when handled
	 */
	/**
	 * Handles a resolve call.
	 * @deprecated pass the path and the call's id, as a `{ path: true }` tap gets them
	 * @overload
	 * @param {CallExpression} expression the call
	 * @param {boolean} weak weak
	 * @returns {boolean | void} true when handled
	 */
	/**
	 * Handles a resolve call.
	 * @param {JavascriptNodeReader | CallExpression} expressionOrPath the path, or the call
	 * @param {number | boolean} nodeOrWeak the call's id with a path, else `weak`
	 * @param {boolean=} weak weak, with a path
	 * @returns {boolean | void} true when handled
	 */
	function processResolveHandler(expressionOrPath, nodeOrWeak, weak) {
		if (typeof nodeOrWeak === "number") {
			return processResolveByPath(
				/** @type {JavascriptNodeReader} */ (expressionOrPath),
				nodeOrWeak,
				/** @type {boolean} */ (weak)
			);
		}
		// TODO in the next major release: remove the ESTree object overload
		return parser._withNodeIds(
			1,
			/** @type {CallExpression} */ (expressionOrPath),
			null,
			null,
			(path, node) => processResolveByPath(path, node, nodeOrWeak)
		);
	}
	return processResolveHandler;
};

class CommonJsImportsParserPlugin {
	/**
	 * Creates an instance of CommonJsImportsParserPlugin.
	 * @param {JavascriptParserOptions} options parser options
	 */
	constructor(options) {
		/** @type {JavascriptParserOptions} */
		this.options = options;
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {JavascriptParser} parser the parser
	 * @returns {void}
	 */
	apply(parser) {
		const options = this.options;
		parser.hooks.collectDestructuringAssignmentProperties.tap(
			{ name: PLUGIN_NAME, path: true },
			(path, node) => {
				if (isRequireCallNode(path, node)) return true;
				// `const NAME = require(...); const { a } = NAME;`
				if (
					path.type(node) === NodeType.Identifier &&
					parser.getTagData(path.name(node), REQUIRE_BINDING_TAG)
				) {
					return true;
				}
			}
		);

		const getContext = () => {
			if (parser.currentTagData) {
				const { context } =
					/** @type {CommonJsImportSettings} */
					(parser.currentTagData);
				return context;
			}
		};

		// #region metadata
		/**
		 * Tap require expression.
		 * @param {string} expression expression
		 * @param {() => Members} getMembers get members
		 */
		const tapRequireExpression = (expression, getMembers) => {
			parser.hooks.typeof
				.for(expression)
				.tap(
					{ name: PLUGIN_NAME, path: true },
					toConstantDependency(parser, JSON.stringify("function"))
				);
			parser.hooks.evaluateTypeof
				.for(expression)
				.tap({ name: PLUGIN_NAME, path: true }, evaluateToString("function"));
			// every `require(...)` evaluates its callee, so this reads the range by id
			parser.hooks.evaluateIdentifier
				.for(expression)
				.tap({ name: PLUGIN_NAME, path: true }, (path, node) =>
					new BasicEvaluatedExpression()
						.setIdentifier(expression, "require", getMembers)
						.setSideEffects(false)
						.setRange(path.range(node))
						.setTruthy()
				);
		};
		tapRequireExpression("require", () => []);
		tapRequireExpression("require.resolve", () => ["resolve"]);
		tapRequireExpression("require.resolveWeak", () => ["resolveWeak"]);
		// #endregion

		// Weird stuff //
		parser.hooks.assign
			.for("require")
			.tap({ name: PLUGIN_NAME, path: true }, (path, node) => {
				// to not leak to global "require", we need to define a local require here.
				const dep = new ConstDependency("var require;", 0);
				dep.loc = parser.getLocation(node);
				parser.state.module.addPresentationalDependency(dep);
				return true;
			});

		// #region Unsupported
		parser.hooks.call
			.for("require.main.require")
			.tap(
				{ name: PLUGIN_NAME, path: true },
				expressionIsUnsupported(
					parser,
					"require.main.require is not supported by webpack."
				)
			);
		parser.hooks.expression
			.for("module.parent.require")
			.tap(
				{ name: PLUGIN_NAME, path: true },
				expressionIsUnsupported(
					parser,
					"module.parent.require is not supported by webpack."
				)
			);
		parser.hooks.call
			.for("module.parent.require")
			.tap(
				{ name: PLUGIN_NAME, path: true },
				expressionIsUnsupported(
					parser,
					"module.parent.require is not supported by webpack."
				)
			);
		// #endregion

		// #region Renaming
		/**
		 * Returns true when set undefined.
		 * @param {JavascriptNodeReader} path the path
		 * @param {number} node the renamed expression
		 * @returns {boolean} true when set undefined
		 */
		const defineUndefined = (path, node) => {
			// To avoid "not defined" error, replace the value with undefined
			const dep = new ConstDependency("undefined", path.range(node));
			dep.loc = parser.getLocation(node);
			parser.state.module.addPresentationalDependency(dep);
			return false;
		};
		parser.hooks.canRename
			.for("require")
			.tap({ name: PLUGIN_NAME, path: true }, () => true);
		parser.hooks.rename
			.for("require")
			.tap({ name: PLUGIN_NAME, path: true }, defineUndefined);
		// #endregion

		// #region Inspection
		const requireCache = createRequireCacheDependency(parser);

		parser.hooks.expression
			.for("require.cache")
			.tap({ name: PLUGIN_NAME, path: true }, requireCache);
		// #endregion

		// #region Require as expression
		const requireAsExpressionHandler = createRequireAsExpressionHandler(
			parser,
			options,
			getContext
		);
		parser.hooks.expression
			.for("require")
			.tap({ name: PLUGIN_NAME, path: true }, requireAsExpressionHandler);
		// #endregion

		// #region Require
		// keyed by the call's id in the tree walk, so it is emptied for each module
		/** @type {Map<number, RequireBindingData>} */
		const requireBindingData = new Map();
		parser.hooks.program.tap({ name: PLUGIN_NAME, path: true }, () => {
			requireBindingData.clear();
		});
		parser.hooks.finish.tap({ name: PLUGIN_NAME, path: true }, () => {
			requireBindingData.clear();
		});
		// every `require(...)` reaches these taps, so they read ids
		const requireCall = createRequireCallHandler(
			parser,
			options,
			getContext,
			requireBindingData
		);
		parser.hooks.call
			.for("require")
			.tap({ name: PLUGIN_NAME, path: true }, requireCall(false));
		parser.hooks.new
			.for("require")
			.tap({ name: PLUGIN_NAME, path: true }, requireCall(true));
		parser.hooks.call
			.for("module.require")
			.tap({ name: PLUGIN_NAME, path: true }, requireCall(false));
		parser.hooks.new
			.for("module.require")
			.tap({ name: PLUGIN_NAME, path: true }, requireCall(true));
		// #endregion

		// #region Require with property access
		/**
		 * The request of `require(...)` the chain starts with, unless it is a local module.
		 * @param {JavascriptNodeReader} path the path
		 * @param {number} callExpr the `require(...)` call
		 * @returns {string | undefined} the request
		 */
		const chainRequest = (path, callExpr) => {
			if (path.fieldCount(Field.arguments, callExpr) !== 1) return;
			const param = evaluateRequest(
				parser,
				path.field(0, Field.arguments, callExpr)
			);
			// The chain replaces the whole call. Side-effecting requests use the
			// ordinary require handler, which preserves their evaluation.
			if (
				param.isString() &&
				!param.couldHaveSideEffects() &&
				!getLocalModule(parser.state, /** @type {string} */ (param.string))
			) {
				return /** @type {string} */ (param.string);
			}
		};
		/**
		 * Returns true when handled.
		 * @param {JavascriptNodeReader} path the path
		 * @param {number} expr expression
		 * @param {CalleeMembers} calleeMembers callee members
		 * @param {number} callExpr call expression
		 * @param {Members} members members
		 * @param {Range[]} memberRanges member ranges
		 * @returns {boolean | void} true when handled
		 */
		const chainHandler = (
			path,
			expr,
			calleeMembers,
			callExpr,
			members,
			memberRanges
		) => {
			const request = chainRequest(path, callExpr);
			if (request === undefined) return;
			const range = path.range(expr);
			const dep = new CommonJsFullRequireDependency(
				request,
				range,
				members,
				memberRanges
			);
			dep.asiSafe = !parser.isAsiPosition(range[0]);
			dep.optional = Boolean(parser.scope.inTry);
			dep._canConcatenate = true;
			dep.loc = parser.getLocation(expr);
			parser.state.current.addDependency(dep);
			ESMImportGuard.attachDependencyGuards(parser, dep);
			return true;
		};
		/**
		 * Call chain handler.
		 * @param {JavascriptNodeReader} path the path
		 * @param {number} expr expression
		 * @param {CalleeMembers} calleeMembers callee members
		 * @param {number} callExpr call expression
		 * @param {Members} members members
		 * @param {Range[]} memberRanges member ranges
		 * @returns {boolean | void} true when handled
		 */
		const callChainHandler = (
			path,
			expr,
			calleeMembers,
			callExpr,
			members,
			memberRanges
		) => {
			const request = chainRequest(path, callExpr);
			if (request === undefined) return;
			const callee = path.field(0, Field.callee, expr);
			const dep = new CommonJsFullRequireDependency(
				request,
				path.range(callee),
				members,
				memberRanges
			);
			dep.call = true;
			dep.namespaceObjectAsContext = Boolean(
				options.strictThisContextOnImports
			);
			dep.asiSafe = !parser.isAsiPosition(path.start(expr));
			dep.optional = Boolean(parser.scope.inTry);
			dep._canConcatenate = true;
			dep.loc = parser.getLocation(callee);
			parser.state.current.addDependency(dep);
			ESMImportGuard.attachDependencyGuards(parser, dep);
			const argumentCount = path.fieldCount(Field.arguments, expr);
			for (let i = 0; i < argumentCount; i++) {
				parser.walkExpression(path.field(i, Field.arguments, expr));
			}
			return true;
		};
		parser.hooks.memberChainOfCallMemberChain
			.for("require")
			.tap({ name: PLUGIN_NAME, path: true }, chainHandler);
		parser.hooks.memberChainOfCallMemberChain
			.for("module.require")
			.tap({ name: PLUGIN_NAME, path: true }, chainHandler);
		parser.hooks.callMemberChainOfCallMemberChain
			.for("require")
			.tap({ name: PLUGIN_NAME, path: true }, callChainHandler);
		parser.hooks.callMemberChainOfCallMemberChain
			.for("module.require")
			.tap({ name: PLUGIN_NAME, path: true }, callChainHandler);
		// #endregion

		// #region Require bound to a const variable

		// Track `const NAME = require(LITERAL)`, so a static member access on `NAME`
		// forwards to the same dependency as a referenced export and a CommonJS
		// module bound to a name still tree-shakes; it reads ids, as every declarator comes here.
		parser.hooks.preDeclarator.tap(
			{ name: PLUGIN_NAME, path: true },
			(path, declarator, statement) => {
				if (path.textOf(Part.kind, statement) !== "const") return;
				const id = path.field(0, Field.id, declarator);
				if (path.type(id) !== NodeType.Identifier) return;
				const init = path.field(0, Field.init, declarator);
				if (init === 0 || path.type(init) !== NodeType.CallExpression) return;
				const callee = path.field(0, Field.callee, init);
				if (
					path.type(callee) !== NodeType.Identifier ||
					path.name(callee) !== "require" ||
					path.fieldCount(Field.arguments, init) !== 1
				) {
					return;
				}
				const arg = path.field(0, Field.arguments, init);
				const request = path.value(arg);
				if (
					path.type(arg) !== NodeType.Literal ||
					typeof request !== "string"
				) {
					return;
				}
				// Only attach binding state when `require` resolves to the free
				// `require` (i.e. it isn't shadowed in the current scope).
				const requireInfo = parser.getFreeInfoFromVariable("require");
				if (!requireInfo || requireInfo.name !== "require") return;
				/** @type {RequireBindingData} */
				const binding = {
					request,
					referencedExports: [],
					dep: null
				};
				requireBindingData.set(init, binding);
				parser.tagVariable(path.name(id), REQUIRE_BINDING_TAG, binding);
				return true;
			}
		);

		// every read of a bound require reaches these taps, so they read ids
		parser.hooks.expression
			.for(REQUIRE_BINDING_TAG)
			.tap({ name: PLUGIN_NAME, path: true }, (path, node) => {
				const binding =
					/** @type {RequireBindingData} */
					(parser.currentTagData);
				if (binding) {
					const properties = parser.destructuringAssignmentPropertiesFor(node);
					if (properties && binding.referencedExports) {
						// `const { a } = NAME` - only the destructured keys are read.
						const referencedExports = binding.referencedExports;
						traverseDestructuringAssignmentProperties(properties, (stack) =>
							referencedExports.push(stack.map((p) => p.id))
						);
					} else {
						// `NAME` is read as a value (not as the object of a static member
						// chain), so we have to assume the whole exports object is used.
						binding.referencedExports = null;
						if (binding.dep) {
							binding.dep.referencedExports = null;
						}
					}
				}
				return true;
			});

		parser.hooks.expressionMemberChain
			.for(REQUIRE_BINDING_TAG)
			.tap({ name: PLUGIN_NAME, path: true }, (_path, _node, members) => {
				const binding =
					/** @type {RequireBindingData} */
					(parser.currentTagData);
				if (binding && binding.referencedExports) {
					binding.referencedExports.push(members);
				}
				// Returning truthy suppresses the parser's fallback chain (which
				// would otherwise walk `NAME` as a bare expression and trigger our
				// `expression` hook above, marking the whole namespace as used).
				return true;
			});

		parser.hooks.callMemberChain
			.for(REQUIRE_BINDING_TAG)
			.tap({ name: PLUGIN_NAME, path: true }, (path, node, members) => {
				const binding =
					/** @type {RequireBindingData} */
					(parser.currentTagData);
				if (binding && binding.referencedExports) {
					if (members.length === 0) {
						// `NAME(...)` - calling the require result directly; the
						// whole exports object is observable.
						binding.referencedExports = null;
						if (binding.dep) {
							binding.dep.referencedExports = null;
						}
					} else {
						binding.referencedExports.push({
							names: members,
							namespaceObjectAsContext: Boolean(
								options.strictThisContextOnImports
							)
						});
					}
				}
				const argumentCount = path.fieldCount(Field.arguments, node);
				for (let i = 0; i < argumentCount; i++) {
					parser.walkExpression(path.field(i, Field.arguments, node));
				}
				return true;
			});

		// Re-exporting the binding lets the require result escape, so the whole
		// exports object is observable. Stage -10 runs before the harmony bail tap.
		parser.hooks.exportSpecifier.tap(
			{ name: PLUGIN_NAME, stage: -10, path: true },
			(_path, _statement, id) => {
				/** @type {RequireBindingData | undefined} */
				const binding = parser.getTagData(id, REQUIRE_BINDING_TAG);
				if (binding) {
					binding.referencedExports = null;
					if (binding.dep) {
						binding.dep.referencedExports = null;
					}
				}
			}
		);
		// #endregion

		// #region Require.resolve
		const processResolve = createProcessResolveHandler(
			parser,
			options,
			getContext
		);

		parser.hooks.call
			.for("require.resolve")
			.tap({ name: PLUGIN_NAME, path: true }, (path, node) =>
				processResolve(path, node, false)
			);
		parser.hooks.call
			.for("require.resolveWeak")
			.tap({ name: PLUGIN_NAME, path: true }, (path, node) =>
				processResolve(path, node, true)
			);
		// #endregion
	}
}

CommonJsImportsParserPlugin.createProcessResolveHandler =
	createProcessResolveHandler;
CommonJsImportsParserPlugin.createRequireAsExpressionHandler =
	createRequireAsExpressionHandler;
CommonJsImportsParserPlugin.createRequireCacheDependency =
	createRequireCacheDependency;
CommonJsImportsParserPlugin.createRequireHandler = createRequireCallHandler;
CommonJsImportsParserPlugin.REQUIRE_BINDING_TAG = REQUIRE_BINDING_TAG;

module.exports = CommonJsImportsParserPlugin;
