/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const {
	evaluateRequestArray
} = require("../../javascript/JavascriptParserHelpers");
const { Field, NodeType } = require("../../javascript/syntax").parser;
const RuntimeGlobals = require("../../runtime/RuntimeGlobals");
const memoize = require("../../util/memoize");

const ContextDependencyHelpers = require("../context/ContextDependencyHelpers");
const ConstDependency = require("../core/ConstDependency");
const RuntimeRequirementsDependency = require("../core/RuntimeRequirementsDependency");
const AMDRequireArrayDependency = require("./AMDRequireArrayDependency");
const AMDRequireContextDependency = require("./AMDRequireContextDependency");
const AMDRequireDependenciesBlock = require("./AMDRequireDependenciesBlock");
const AMDRequireDependency = require("./AMDRequireDependency");
const AMDRequireItemDependency = require("./AMDRequireItemDependency");
const LocalModuleDependency = require("./LocalModuleDependency");
const { getLocalModule } = require("./LocalModulesHelpers");
const UnsupportedDependency = require("./UnsupportedDependency");

// only `require.ensure` and AMD calls read functions by id
const getFunctionNode = memoize(() => require("../helpers/getFunctionNode"));

const getUnsupportedFeatureWarning = memoize(() =>
	require("../../errors/UnsupportedFeatureWarning")
);

/** @import { CallExpression, Expression, SpreadElement } from "estree" */
/**
 * @import {
 * 	JavascriptParserOptions
 * } from "../../../declarations/WebpackOptions.js"
 */
/** @import Dependency, { DependencyLocation, RealDependencyLocation } from "../../graph/Dependency.js" */
/** @import DependenciesBlock from "../../graph/DependenciesBlock.js" */
/** @import BasicEvaluatedExpression from "../../javascript/BasicEvaluatedExpression.js" */
/** @import JavascriptParser, { JavascriptNodeReader, Range } from "../../javascript/JavascriptParser.js" */
/** @import LocalModule from "./LocalModule.js" */
/** @import { SyntaxTree } from "../../javascript/syntax-parser.js" */

const AMD_FREE_PARAMS = ["require", "module", "exports"];

/**
 * Walks a callback's block body as a function body, so its `var`s are local.
 * A `var` redeclaring a `require`, `module` or `exports` parameter keeps it.
 * @param {JavascriptParser} parser the parser
 * @param {number} block the body
 * @param {string[]} kept the parameters left to webpack's own bindings
 * @returns {void}
 */
const walkFunctionBlock = (parser, block, kept) => {
	parser._detectModeNode(block);
	const prev = parser._prevStatement;
	parser._preWalkScope(block);
	parser._prevStatement = prev;
	const tree = /** @type {SyntaxTree} */ (parser._tree);
	/**
	 * @param {string} name a kept parameter
	 * @returns {boolean} whether a function declaration of the body replaces it
	 */
	const declaresFunction = (name) => {
		const count = tree.fieldCount(Field.body, block);
		for (let i = 0; i < count; i++) {
			const statement = tree.field(i, Field.body, block);
			if (tree.type(statement) !== NodeType.FunctionDeclaration) continue;
			const id = tree.field(0, Field.id, statement);
			if (id !== 0 && tree.name(id) === name) return true;
		}
		return false;
	};
	for (const name of kept) {
		// a function declaration replaces the parameter, a `var` does not
		if (
			parser.scope.definitions.get(name) === parser.scope &&
			!declaresFunction(name)
		) {
			parser.undefineVariable(name);
		}
	}
	parser.walkStatement(block);
};

const PLUGIN_NAME = "AMDRequireDependenciesBlockParserPlugin";

/**
 * Whether an argument holds an `await` or `yield` of the calling function,
 * which the template would move into a plain, non-async function.
 * @param {JavascriptNodeReader} path the reader of the node
 * @param {number} argument the `require()` argument
 * @returns {boolean} true when it holds one outside a nested function
 */
const hasOwnAwaitOrYield = (path, argument) => {
	const stack = [argument];
	let node;
	while ((node = stack.pop()) !== undefined) {
		switch (path.type(node)) {
			case NodeType.AwaitExpression:
			case NodeType.YieldExpression:
				return true;
			case NodeType.FunctionExpression:
			case NodeType.ArrowFunctionExpression:
				continue;
		}
		path.pushChildren(node, stack);
	}
	return false;
};

class AMDRequireDependenciesBlockParserPlugin {
	/**
	 * Creates an instance of AMDRequireDependenciesBlockParserPlugin.
	 * @param {JavascriptParserOptions} options parserOptions
	 */
	constructor(options) {
		/** @type {JavascriptParserOptions} */
		this.options = options;
	}

	/**
	 * Process function argument, by id.
	 * @overload
	 * @param {JavascriptParser} parser the parser
	 * @param {JavascriptNodeReader} path the reader of the node
	 * @param {number} node the argument, its id in the tree walk
	 * @returns {boolean} need bind this
	 */
	/**
	 * Process function argument.
	 * @deprecated pass the path and the node's id, as a `{ path: true }` tap gets them
	 * @overload
	 * @param {JavascriptParser} parser the parser
	 * @param {Expression | SpreadElement} expression the argument
	 * @returns {boolean} need bind this
	 */
	/**
	 * Process function argument.
	 * @param {JavascriptParser} parser the parser
	 * @param {JavascriptNodeReader | Expression | SpreadElement} expressionOrPath the path, or the argument
	 * @param {number=} node the argument, its id in the tree walk, with a path
	 * @returns {boolean} need bind this
	 */
	processFunctionArgument(parser, expressionOrPath, node) {
		if (typeof node === "number") {
			return this.processFunctionArgumentByPath(
				parser,
				/** @type {JavascriptNodeReader} */ (expressionOrPath),
				node
			);
		}
		// TODO in the next major release: remove the ESTree object overload
		return parser._withNodeIds(
			1,
			/** @type {Expression | SpreadElement} */ (expressionOrPath),
			null,
			null,
			(path, node) => this.processFunctionArgumentByPath(parser, path, node)
		);
	}

	/**
	 * `processFunctionArgument` for an argument read by id.
	 * @param {JavascriptParser} parser the parser
	 * @param {JavascriptNodeReader} path the reader of the argument's nodes
	 * @param {number} node the argument
	 * @returns {boolean} need bind this
	 */
	processFunctionArgumentByPath(parser, path, node) {
		const fnData = getFunctionNode()(path, node);
		if (fnData === undefined) {
			parser.walkExpression(node);
			return true;
		}
		const { fn } = fnData;
		/** @type {number[]} */
		const params = [];
		/** @type {string[]} */
		const kept = [];
		const count = path.fieldCount(Field.params, fn);
		for (let i = 0; i < count; i++) {
			const param = path.field(i, Field.params, fn);
			const name = path.name(param);
			if (AMD_FREE_PARAMS.includes(name)) {
				kept.push(name);
			} else {
				params.push(param);
			}
		}
		parser.inFunctionScope(true, params, () => {
			const body = path.field(0, Field.body, fn);
			if (path.type(body) === NodeType.BlockStatement) {
				walkFunctionBlock(parser, body, kept);
			} else {
				parser.walkExpression(body);
			}
		});
		for (const expression of fnData.expressions) {
			parser.walkExpression(expression);
		}
		return fnData.needThis !== false;
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {JavascriptParser} parser the parser
	 * @returns {void}
	 */
	apply(parser) {
		// every CommonJS `require(...)` reaches this tap too, so it reads ids: with
		// one argument only an array is an AMD require
		parser.hooks.call
			.for("require")
			.tap({ name: PLUGIN_NAME, path: true }, (path, node) => {
				const argumentCount = path.fieldCount(Field.arguments, node);
				if (argumentCount === 0 || argumentCount > 3) return;
				if (argumentCount === 1) {
					const param = parser.evaluateExpression(
						path.field(0, Field.arguments, node)
					);
					if (!param.isArray() && !param.isConstArray()) return;
				}
				return this.processCallRequireByPath(parser, path, node);
			});
	}

	/**
	 * Processes the provided parser.
	 * @param {JavascriptParser} parser the parser
	 * @param {number} expr the call, its id in the tree walk
	 * @param {BasicEvaluatedExpression} param param
	 * @returns {boolean | undefined} result
	 */
	processArray(parser, expr, param) {
		if (param.isArray()) {
			for (const p of /** @type {BasicEvaluatedExpression[]} */ (param.items)) {
				const result = this.processItem(parser, expr, p);
				if (result === undefined) {
					this.processContext(parser, expr, p);
				}
			}
			return true;
		} else if (param.isConstArray()) {
			/** @type {(string | LocalModuleDependency | AMDRequireItemDependency)[]} */
			const deps = [];
			for (const request of /** @type {string[]} */ (param.array)) {
				/** @type {string | LocalModuleDependency | AMDRequireItemDependency} */
				let dep;
				/** @type {undefined | null | LocalModule} */
				let localModule;
				if (request === "require") {
					dep = RuntimeGlobals.require;
					parser.state.module.addPresentationalDependency(
						new RuntimeRequirementsDependency([dep])
					);
				} else if (request === "exports") {
					dep = parser.state.module.exportsArgument;
					parser.state.module.addPresentationalDependency(
						new RuntimeRequirementsDependency([RuntimeGlobals.exports])
					);
				} else if (request === "module") {
					dep = parser.state.module.moduleArgument;
					parser.state.module.addPresentationalDependency(
						new RuntimeRequirementsDependency([RuntimeGlobals.module])
					);
				} else if ((localModule = getLocalModule(parser.state, request))) {
					localModule.flagUsed();
					dep = new LocalModuleDependency(localModule, undefined, false);
					dep.loc = parser.getLocation(expr);
					parser.state.module.addPresentationalDependency(dep);
				} else {
					dep = this.newRequireItemDependency(request);
					dep.loc = parser.getLocation(expr);
					dep.optional = Boolean(parser.scope.inTry);
					parser.state.current.addDependency(dep);
				}
				deps.push(dep);
			}
			const dep = this.newRequireArrayDependency(
				deps,
				/** @type {Range} */
				(param.range)
			);
			dep.loc = parser.getLocation(expr);
			dep.optional = Boolean(parser.scope.inTry);
			parser.state.module.addPresentationalDependency(dep);
			return true;
		}
	}

	/**
	 * Processes the provided parser.
	 * @param {JavascriptParser} parser the parser
	 * @param {number} expr the call, its id in the tree walk
	 * @param {BasicEvaluatedExpression} param param
	 * @returns {boolean | undefined} result
	 */
	processItem(parser, expr, param) {
		if (param.isConditional()) {
			for (const p of /** @type {BasicEvaluatedExpression[]} */ (
				param.options
			)) {
				const result = this.processItem(parser, expr, p);
				if (result === undefined) {
					this.processContext(parser, expr, p);
				}
			}
			return true;
		} else if (param.isString()) {
			/** @type {Dependency} */
			let dep;
			/** @type {LocalModule | null | undefined} */
			let localModule;
			if (param.string === "require") {
				dep = new ConstDependency(
					RuntimeGlobals.require,
					/** @type {Range} */
					(param.range),
					[RuntimeGlobals.require]
				);
			} else if (param.string === "module") {
				dep = new ConstDependency(
					parser.state.module.moduleArgument,
					/** @type {Range} */
					(param.range),
					[RuntimeGlobals.module]
				);
			} else if (param.string === "exports") {
				dep = new ConstDependency(
					parser.state.module.exportsArgument,
					/** @type {Range} */
					(param.range),
					[RuntimeGlobals.exports]
				);
			} else if (
				(localModule = getLocalModule(
					parser.state,
					/** @type {string} */
					(param.string)
				))
			) {
				localModule.flagUsed();
				dep = new LocalModuleDependency(localModule, param.range, false);
			} else {
				dep = this.newRequireItemDependency(
					/** @type {string} */
					(param.string),
					param.range
				);
				dep.loc = parser.getLocation(expr);
				dep.optional = Boolean(parser.scope.inTry);
				parser.state.current.addDependency(dep);
				return true;
			}
			dep.loc = parser.getLocation(expr);
			parser.state.module.addPresentationalDependency(dep);
			return true;
		}
	}

	/**
	 * Processes the provided parser.
	 * @param {JavascriptParser} parser the parser
	 * @param {number} expr the call, its id in the tree walk
	 * @param {BasicEvaluatedExpression} param param
	 * @returns {boolean | undefined} result
	 */
	processContext(parser, expr, param) {
		const dep = ContextDependencyHelpers.create(
			AMDRequireContextDependency,
			/** @type {Range} */
			(param.range),
			param,
			expr,
			this.options,
			{
				category: "amd"
			},
			parser
		);
		if (!dep) return;
		dep.loc = parser.getLocation(expr);
		dep.optional = Boolean(parser.scope.inTry);
		parser.state.current.addDependency(dep);
		return true;
	}

	/**
	 * Process array for request string.
	 * @param {BasicEvaluatedExpression} param param
	 * @returns {string | undefined} result
	 */
	processArrayForRequestString(param) {
		if (param.isArray()) {
			const result =
				/** @type {BasicEvaluatedExpression[]} */
				(param.items).map((item) => this.processItemForRequestString(item));
			if (result.every(Boolean)) return result.join(" ");
		} else if (param.isConstArray()) {
			return /** @type {string[]} */ (param.array).join(" ");
		}
	}

	/**
	 * Process item for request string.
	 * @param {BasicEvaluatedExpression} param param
	 * @returns {string | undefined} result
	 */
	processItemForRequestString(param) {
		if (param.isConditional()) {
			const result =
				/** @type {BasicEvaluatedExpression[]} */
				(param.options).map((item) => this.processItemForRequestString(item));
			if (result.every(Boolean)) return result.join("|");
		} else if (param.isString()) {
			return param.string;
		}
	}

	/**
	 * Process call require, by id.
	 * @overload
	 * @param {JavascriptParser} parser the parser
	 * @param {JavascriptNodeReader} path the reader of the node
	 * @param {number} node the call, its id in the tree walk
	 * @returns {boolean | undefined} result
	 */
	/**
	 * Process call require.
	 * @deprecated pass the path and the node's id, as a `{ path: true }` tap gets them
	 * @overload
	 * @param {JavascriptParser} parser the parser
	 * @param {CallExpression} expression the call
	 * @returns {boolean | undefined} result
	 */
	/**
	 * Process call require.
	 * @param {JavascriptParser} parser the parser
	 * @param {JavascriptNodeReader | CallExpression} expressionOrPath the path, or the call
	 * @param {number=} node the call, its id in the tree walk, with a path
	 * @returns {boolean | undefined} result
	 */
	processCallRequire(parser, expressionOrPath, node) {
		if (typeof node === "number") {
			return this.processCallRequireByPath(
				parser,
				/** @type {JavascriptNodeReader} */ (expressionOrPath),
				node
			);
		}
		// TODO in the next major release: remove the ESTree object overload
		return parser._withNodeIds(
			1,
			/** @type {CallExpression} */ (expressionOrPath),
			null,
			null,
			(path, node) => this.processCallRequireByPath(parser, path, node)
		);
	}

	/**
	 * `processCallRequire` for a call read by id.
	 * @param {JavascriptParser} parser the parser
	 * @param {JavascriptNodeReader} path the reader of the call's nodes
	 * @param {number} node the call
	 * @returns {boolean | undefined} result
	 */
	processCallRequireByPath(parser, path, node) {
		/** @type {BasicEvaluatedExpression | undefined} */
		let param;
		/** @type {AMDRequireDependenciesBlock | undefined | null} */
		let depBlock;
		/** @type {AMDRequireDependency | undefined} */
		let dep;
		/** @type {boolean | undefined} */
		let result;

		const old = parser.state.current;
		const argumentCount = path.fieldCount(Field.arguments, node);

		if (argumentCount >= 1) {
			param = evaluateRequestArray(
				parser,
				path,
				path.field(0, Field.arguments, node)
			);
			depBlock = this.newRequireDependenciesBlock(
				parser.getLocation(node),
				this.processArrayForRequestString(param)
			);
			dep = this.newRequireDependency(
				path.range(node),
				/** @type {Range} */ (param.range),
				argumentCount > 1
					? path.range(path.field(1, Field.arguments, node))
					: null,
				argumentCount > 2
					? path.range(path.field(2, Field.arguments, node))
					: null
			);
			dep.loc = parser.getLocation(node);
			depBlock.addDependency(dep);

			parser.state.current = /** @type {typeof parser.state.current} */ (
				/** @type {DependenciesBlock} */ (depBlock)
			);
		}

		if (argumentCount === 1) {
			// Checked before the items are walked, the default walk adds them then
			if (hasOwnAwaitOrYield(path, path.field(0, Field.arguments, node))) {
				parser.state.current = old;
				return;
			}
			parser.inFunctionScope(true, [], () => {
				result = this.processArray(
					parser,
					node,
					/** @type {BasicEvaluatedExpression} */
					(param)
				);
			});
			parser.state.current = old;
			if (!result) {
				return;
			}
			parser.state.current.addBlock(
				/** @type {AMDRequireDependenciesBlock} */
				(depBlock)
			);
			return true;
		}

		if (argumentCount === 2 || argumentCount === 3) {
			try {
				let awaits = false;
				for (let i = 0; i < argumentCount && !awaits; i++) {
					awaits = hasOwnAwaitOrYield(
						path,
						path.field(i, Field.arguments, node)
					);
				}
				// The whole call is replaced then, so its items are not walked
				if (!awaits) {
					parser.inFunctionScope(true, [], () => {
						result = this.processArray(
							parser,
							node,
							/** @type {BasicEvaluatedExpression} */
							(param)
						);
					});
				}
				if (!result || awaits) {
					const dep = new UnsupportedDependency(
						"unsupported",
						path.range(node)
					);
					old.addPresentationalDependency(dep);
					if (parser.state.module) {
						const loc = /** @type {RealDependencyLocation} */ (
							parser.getLocation(node)
						);
						parser.state.module.addError(
							new (getUnsupportedFeatureWarning())(
								`Cannot statically analyse 'require(\u2026, \u2026)' in line ${loc.start.line}`,
								loc
							)
						);
					}
					depBlock = null;
					return true;
				}
				/** @type {AMDRequireDependency} */
				(dep).functionBindThis = this.processFunctionArgumentByPath(
					parser,
					path,
					path.field(1, Field.arguments, node)
				);
				if (argumentCount === 3) {
					/** @type {AMDRequireDependency} */
					(dep).errorCallbackBindThis = this.processFunctionArgumentByPath(
						parser,
						path,
						path.field(2, Field.arguments, node)
					);
				}
			} finally {
				parser.state.current = old;
				if (depBlock) parser.state.current.addBlock(depBlock);
			}
			return true;
		}
	}

	/**
	 * New require dependencies block.
	 * @param {DependencyLocation} loc location
	 * @param {string=} request request
	 * @returns {AMDRequireDependenciesBlock} AMDRequireDependenciesBlock
	 */
	newRequireDependenciesBlock(loc, request) {
		return new AMDRequireDependenciesBlock(loc, request);
	}

	/**
	 * New require dependency.
	 * @param {Range} outerRange outer range
	 * @param {Range} arrayRange array range
	 * @param {Range | null} functionRange function range
	 * @param {Range | null} errorCallbackRange error callback range
	 * @returns {AMDRequireDependency} dependency
	 */
	newRequireDependency(
		outerRange,
		arrayRange,
		functionRange,
		errorCallbackRange
	) {
		return new AMDRequireDependency(
			outerRange,
			arrayRange,
			functionRange,
			errorCallbackRange
		);
	}

	/**
	 * New require item dependency.
	 * @param {string} request request
	 * @param {Range=} range range
	 * @returns {AMDRequireItemDependency} AMDRequireItemDependency
	 */
	newRequireItemDependency(request, range) {
		return new AMDRequireItemDependency(request, range);
	}

	/**
	 * New require array dependency.
	 * @param {(string | LocalModuleDependency | AMDRequireItemDependency)[]} depsArray deps array
	 * @param {Range} range range
	 * @returns {AMDRequireArrayDependency} AMDRequireArrayDependency
	 */
	newRequireArrayDependency(depsArray, range) {
		return new AMDRequireArrayDependency(depsArray, range);
	}
}

module.exports = AMDRequireDependenciesBlockParserPlugin;
