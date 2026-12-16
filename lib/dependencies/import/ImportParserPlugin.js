/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const AsyncDependenciesBlock = require("../../graph/AsyncDependenciesBlock");

const { isVariableInfo } = require("../../javascript/JavascriptParser");
const { evaluateRequest } = require("../../javascript/JavascriptParserHelpers");
const { Field, Flag, NodeType, Part } =
	require("../../javascript/syntax").parser;
const Template = require("../../template/Template");
const memoize = require("../../util/memoize");
const ContextDependencyHelpers = require("../context/ContextDependencyHelpers");
const ConstDependency = require("../core/ConstDependency");
const { createGetImportPhase } = require("../core/ImportPhase");
const { getNonOptionalPart } = require("../esm/ESMImportDependency");
const ESMImportGuard = require("../esm/ESMImportGuard");
const traverseDestructuringAssignmentProperties = require("../helpers/traverseDestructuringAssignmentProperties");
const ImportContextDependency = require("./ImportContextDependency");
const ImportDependency = require("./ImportDependency");
const ImportEagerDependency = require("./ImportEagerDependency");
const ImportWeakDependency = require("./ImportWeakDependency");

const getUnsupportedFeatureWarning = memoize(() =>
	require("../../errors/UnsupportedFeatureWarning")
);

const getCommentCompilationWarning = memoize(() =>
	require("../../errors/CommentCompilationWarning")
);

const getAttributesHelper = memoize(() =>
	require("../helpers/importAttributes")
);

/**
 * @import {
 * 	JavascriptParserOptions
 * } from "../../../declarations/WebpackOptions.js"
 */
/** @import { RawChunkGroupOptions } from "../../graph/ChunkGroup.js" */
/** @import { ContextMode } from "../../context/ContextModule.js" */
/** @import { DependencyLocation, ReferencedSpecifiers } from "../../graph/Dependency.js" */
/** @import { TreeValue } from "../../javascript/syntax-parser.js" */
/**
 * @import JavascriptParser, {
 * 	ImportAttributes,
 * 	ImportExpression,
 * 	JavascriptNodeReader,
 * 	JavascriptParserState, Range, Tag
 * } from "../../javascript/JavascriptParser.js"
 */
/** @import BasicEvaluatedExpression from "../../javascript/BasicEvaluatedExpression.js" */

/** @typedef {{ references: ReferencedSpecifiers, expression: ImportExpression }} ImportSettings */
/** @typedef {Map<number, ReferencedSpecifiers>} State the references of each `import()`, by its node */

// A parse's nodes are ids of its reader, so the state is kept per reader too
/** @type {WeakMap<JavascriptParserState, WeakMap<JavascriptNodeReader, State>>} */
const parserStateMap = new WeakMap();
/** @type {Tag<ImportSettings>} */
const dynamicImportTag = Symbol("import()");

/**
 * Returns import parser plugin state.
 * @param {JavascriptParser} parser javascript parser
 * @param {JavascriptNodeReader} path the reader of the parse's nodes
 * @returns {State} import parser plugin state
 */
function getState(parser, path) {
	let readers = parserStateMap.get(parser.state);
	if (readers === undefined) {
		readers = new WeakMap();
		parserStateMap.set(parser.state, readers);
	}
	let state = readers.get(path);
	if (state === undefined) {
		state = new Map();
		readers.set(path, state);
	}
	return state;
}

/**
 * Tag dynamic import referenced.
 * @param {JavascriptParser} parser javascript parser
 * @param {JavascriptNodeReader} path the reader of the import expression
 * @param {number} importCall the import expression
 * @param {string} variableName variable name
 */
function tagDynamicImportReferenced(parser, path, importCall, variableName) {
	const state = getState(parser, path);
	/** @type {ReferencedSpecifiers} */
	const references = state.get(importCall) || [];
	state.set(importCall, references);
	parser.tagVariable(
		variableName,
		dynamicImportTag,
		/** @type {ImportSettings} */ ({
			references,
			// made only for a reader, which webpack's own taps never are
			get expression() {
				return /** @type {ImportExpression} */ (path.object(importCall));
			}
		})
	);
}

/**
 * The namespace parameter of an `import().then()` call's fulfilled callback.
 * @param {JavascriptNodeReader} path the reader of the call
 * @param {number} importThen the `import().then()` call
 * @returns {number} the identifier or object pattern, `0` for none
 */
function getFulfilledCallbackNamespaceNode(path, importThen) {
	if (path.fieldCount(Field.arguments, importThen) === 0) return 0;
	const callback = path.field(0, Field.arguments, importThen);
	const type = path.type(callback);
	if (
		(type !== NodeType.ArrowFunctionExpression &&
			type !== NodeType.FunctionExpression) ||
		path.fieldCount(Field.params, callback) === 0
	) {
		return 0;
	}
	const param = path.field(0, Field.params, callback);
	const paramType = path.type(param);
	return paramType === NodeType.Identifier ||
		paramType === NodeType.ObjectPattern
		? param
		: 0;
}

/**
 * `walkImportThenFulfilledCallback` for the tree walk, by id: the callback is
 * scoped and walked as `inFunctionScope` and the walk of a function do it.
 * @param {JavascriptParser} parser javascript parser
 * @param {JavascriptNodeReader} path the parse's tree
 * @param {number} importCallNode the import expression
 * @param {number} callback the fulfilled callback
 * @param {number} namespaceObjArg its namespace parameter
 */
function walkImportThenFulfilledCallbackNode(
	parser,
	path,
	importCallNode,
	callback,
	namespaceObjArg
) {
	const arrow = path.type(callback) === NodeType.ArrowFunctionExpression;
	const wasTopLevel = parser.scope.topLevelScope;
	parser.scope.topLevelScope = arrow && wasTopLevel ? "arrow" : false;
	const oldScope = parser._openFunctionScope(!arrow);
	const paramCount = path.fieldCount(Field.params, callback);
	for (let i = 0; i < paramCount; i++) {
		const param = path.field(i, Field.params, callback);
		if (path.type(param) === NodeType.Identifier) {
			parser._enterNameNode(param);
		} else {
			parser._enterPatternNode(param, parser._defineVariable);
		}
	}
	// Add function name in scope for recursive calls
	if (!arrow) {
		const name = path.field(0, Field.id, callback);
		if (name !== 0) parser._enterNameNode(name);
	}
	parser.scope.topLevelScope =
		arrow && oldScope.topLevelScope ? "arrow" : false;
	if (path.type(namespaceObjArg) === NodeType.Identifier) {
		tagDynamicImportReferenced(
			parser,
			path,
			importCallNode,
			path.name(namespaceObjArg)
		);
	} else {
		parser._enterDestructuringAssignmentNode(namespaceObjArg, importCallNode);
		const referencedPropertiesInDestructuring =
			parser.destructuringAssignmentPropertiesFor(importCallNode);
		if (referencedPropertiesInDestructuring) {
			const references = /** @type {ReferencedSpecifiers} */ (
				getState(parser, path).get(importCallNode)
			);
			traverseDestructuringAssignmentProperties(
				referencedPropertiesInDestructuring,
				(stack) => references.push(stack.map((p) => p.id))
			);
		}
	}
	for (let i = 0; i < paramCount; i++) {
		parser._walkPatternNode(path.field(i, Field.params, callback));
	}
	const body = path.field(0, Field.body, callback);
	if (path.type(body) === NodeType.BlockStatement) {
		parser._detectModeNode(body);
		const prev = parser._prevStatement;
		parser._preWalkScope(body);
		parser._prevStatement = prev;
		parser._walkStatementNode(body);
	} else {
		parser._walkExpressionNode(body);
	}
	parser.scope = oldScope;
	parser.scope.topLevelScope = wasTopLevel;
}

/**
 * Exports from enumerable.
 * @template T
 * @param {Iterable<T>} enumerable enumerable
 * @returns {T[][]} array of array
 */
const exportsFromEnumerable = (enumerable) =>
	Array.from(enumerable, (e) => [e]);

/**
 * Replaces a branch that a constant test never runs with `0`, without walking it.
 * @param {JavascriptParser} parser the parser
 * @param {JavascriptNodeReader} path the reader of its nodes
 * @param {number} branch the branch
 * @returns {void}
 */
const removeDeadBranch = (parser, path, branch) => {
	const dep = new ConstDependency("0", path.range(branch));
	dep.loc = parser.getLocation(parser.nodeOfPath(path, branch));
	parser.state.module.addPresentationalDependency(dep);
};

/**
 * A collected conditional request target: the range of the request node and
 * whether the original expression must stay evaluated before the import.
 * @typedef {object} ConditionalRequest
 * @property {Range} range the source range of the request node
 * @property {boolean} preserveExpression true to keep and wrap the expression in place
 */

/**
 * Walks a conditional request argument as its evaluation folds it: tests are
 * walked, dead branches become `0`, and each request's target is collected.
 * @param {JavascriptParser} parser the parser
 * @param {JavascriptNodeReader} path the reader of its nodes
 * @param {number} expression the argument or one of its branches
 * @param {ConditionalRequest[]} requests receives the target of each request, in option order
 * @returns {void}
 */
const walkConditionalRequest = (parser, path, expression, requests) => {
	const type = path.type(expression);
	if (type === NodeType.ConditionalExpression) {
		const test = parser.nodeOfPath(path, path.field(0, Field.test, expression));
		const bool = parser.evaluateExpression(test).asBool();
		parser.walkExpression(test);
		if (bool === undefined) {
			const consequent = path.field(0, Field.consequent, expression);
			walkConditionalRequest(parser, path, consequent, requests);
			const alternate = path.field(0, Field.alternate, expression);
			walkConditionalRequest(parser, path, alternate, requests);
		} else {
			const consequent = path.field(0, Field.consequent, expression);
			const alternate = path.field(0, Field.alternate, expression);
			removeDeadBranch(parser, path, bool ? alternate : consequent);
			walkConditionalRequest(
				parser,
				path,
				bool ? consequent : alternate,
				requests
			);
		}
	} else if (type === NodeType.LogicalExpression) {
		// Within a conditional of strings, the left side always decides which
		// side is the value, as the evaluator folds it.
		const left = path.field(0, Field.left, expression);
		const right = path.field(0, Field.right, expression);
		const operator = path.textOf(Part.operator, expression);
		const value = parser.evaluateExpression(parser.nodeOfPath(path, left));
		const keepRight =
			operator === "??"
				? value.asNullish()
				: value.asBool() === (operator === "&&");
		if (keepRight) {
			parser.walkExpression(parser.nodeOfPath(path, left));
			walkConditionalRequest(parser, path, right, requests);
		} else if (!value.couldHaveSideEffects()) {
			// The import replaces the whole expression: `promise && 0` is `0`.
			requests.push({
				range: path.range(expression),
				preserveExpression: false
			});
		} else {
			// The left still runs, but now yields the import promise instead of
			// the request string. Do not test the promise's truthiness.
			const [start, end] = path.range(expression);
			const [leftStart, leftEnd] = path.range(left);
			const loc = parser.getLocation(parser.nodeOfPath(path, expression));
			const grouped = start !== leftStart;
			if (grouped) {
				const open = new ConstDependency("(", [start, leftStart]);
				open.loc = loc;
				parser.state.module.addPresentationalDependency(open);
			}
			const close = new ConstDependency(grouped ? ")" : "", [leftEnd, end]);
			close.loc = loc;
			parser.state.module.addPresentationalDependency(close);
			walkConditionalRequest(parser, path, left, requests);
		}
	} else {
		const expr = parser.nodeOfPath(path, expression);
		const preserveExpression = parser
			.evaluateExpression(expr)
			.couldHaveSideEffects();
		if (preserveExpression) {
			parser.walkExpression(expr);
		}
		requests.push({ range: path.range(expression), preserveExpression });
	}
};

const PLUGIN_NAME = "ImportParserPlugin";

/**
 * The name of a property's plain key, as the runtime reads it.
 * @param {JavascriptNodeReader} path the reader of the property
 * @param {number} property the property
 * @returns {TreeValue | undefined} its name: a string, or a literal key's value
 */
const propertyKeyName = (path, property) => {
	const key = path.field(0, Field.key, property);
	const type = path.type(key);
	return type === NodeType.Identifier
		? path.name(key)
		: type === NodeType.Literal
			? path.value(key)
			: undefined;
};

/**
 * Whether a node is a property, neither computed nor a getter or setter.
 * @param {JavascriptNodeReader} path the reader of the node
 * @param {number} node the node
 * @returns {boolean} true for a plain `key: value` property
 */
const isPlainProperty = (path, node) =>
	path.type(node) === NodeType.Property &&
	path.textOf(Part.kind, node) === "init" &&
	!path.flag(Flag.computed, node);

/**
 * Whether an `import()` second argument is a fully static attributes object
 * (every `with`/`assert` value is a string literal). Only then can webpack use
 * the attributes at build time; otherwise the argument must be evaluated and
 * validated at runtime per spec.
 * @param {JavascriptNodeReader} path the reader of the argument
 * @param {number} node the second argument
 * @returns {boolean} true if statically extractable
 */
const isStaticStringAttributes = (path, node) => {
	if (path.type(node) !== NodeType.ObjectExpression) return false;
	const count = path.fieldCount(Field.properties, node);
	for (let i = 0; i < count; i++) {
		const prop = path.field(i, Field.properties, node);
		if (!isPlainProperty(path, prop)) return false;
		const keyName = propertyKeyName(path, prop);
		// Any other key is an expression webpack cannot account for, and its
		// value still evaluates, so the argument has to stay.
		// TODO in the next major release: remove the legacy `assert` key
		if (keyName !== "with" && keyName !== "assert") return false;
		const value = path.field(0, Field.value, prop);
		if (path.type(value) !== NodeType.ObjectExpression) return false;
		const attributeCount = path.fieldCount(Field.properties, value);
		for (let j = 0; j < attributeCount; j++) {
			const attr = path.field(j, Field.properties, value);
			if (!isPlainProperty(path, attr)) return false;
			const attrValue = path.field(0, Field.value, attr);
			if (
				path.type(attrValue) !== NodeType.Literal ||
				typeof path.value(attrValue) !== "string"
			) {
				return false;
			}
		}
	}
	return true;
};

/**
 * Whether an evaluated value is a primitive, which holds no import attributes.
 * @param {BasicEvaluatedExpression} value the evaluated value
 * @returns {boolean} true for a known primitive
 */
const isPrimitive = (value) =>
	value.isUndefined() ||
	value.isNull() ||
	value.isString() ||
	value.isNumber() ||
	value.isBigInt() ||
	value.isBoolean();

/**
 * The name of a property's key, a computed one by its evaluated string.
 * @param {JavascriptParser} parser the parser
 * @param {JavascriptNodeReader} path the reader of the property
 * @param {number} property the property
 * @returns {TreeValue | undefined} the key's name, undefined when unknown
 */
const evaluatedKeyName = (parser, path, property) => {
	if (!path.flag(Flag.computed, property)) {
		return propertyKeyName(path, property);
	}
	const key = parser.evaluateExpression(
		parser.nodeOfPath(path, path.field(0, Field.key, property))
	);
	return key.isString() ? key.string : undefined;
};

/**
 * The expression whose value a sequence expression yields, its last one.
 * @param {JavascriptNodeReader} path the reader of the expression
 * @param {number} node the expression
 * @returns {number} the expression giving the value
 */
const valueExpression = (path, node) => {
	while (path.type(node) === NodeType.SequenceExpression) {
		node = path.field(
			path.fieldCount(Field.expressions, node) - 1,
			Field.expressions,
			node
		);
	}
	return node;
};

/**
 * The last definition of each key of an object literal, as the runtime keeps
 * it, and the index of the last entry whose key is unknown (a spread or a
 * computed key), -1 when there is none.
 * @param {JavascriptParser} parser the parser
 * @param {JavascriptNodeReader} path the reader of the object
 * @param {number} object the object expression
 * @returns {{ definitions: Map<string, { property: number, index: number }>, lastUnknown: number }} the definitions
 */
const lastDefinitions = (parser, path, object) => {
	/** @type {Map<string, { property: number, index: number }>} */
	const definitions = new Map();
	let lastUnknown = -1;
	const count = path.fieldCount(Field.properties, object);
	for (let i = 0; i < count; i++) {
		const property = path.field(i, Field.properties, object);
		const name =
			path.type(property) === NodeType.Property
				? evaluatedKeyName(parser, path, property)
				: undefined;
		if (name === undefined) lastUnknown = i;
		else definitions.set(String(name), { property, index: i });
	}
	return { definitions, lastUnknown };
};

/**
 * `getImportAttributes` for an `import()` second argument, by id: the runtime
 * reads `with` (or legacy `assert`) by name; a repeated key keeps its last value.
 * @param {JavascriptParser} parser the parser
 * @param {JavascriptNodeReader} path the reader of the argument
 * @param {number} argument the second argument
 * @returns {ImportAttributes | undefined | null} import attributes, null when they can't be determined at build time
 */
const getImportCallAttributes = (parser, path, argument) => {
	const options = valueExpression(path, argument);
	if (path.type(options) !== NodeType.ObjectExpression) {
		const value = parser.evaluateExpression(parser.nodeOfPath(path, options));
		return isPrimitive(value) ? undefined : null;
	}
	const { definitions, lastUnknown } = lastDefinitions(parser, path, options);
	const withDefinition = definitions.get("with");
	// an unknown key may be a `with` that replaces an earlier one or the `assert`
	// TODO in the next major release: remove the legacy `assert` key and `_isLegacyAssert`
	const definition =
		withDefinition !== undefined && withDefinition.index > lastUnknown
			? withDefinition
			: lastUnknown === -1
				? definitions.get("assert")
				: null;
	if (definition === null) return null;
	if (definition === undefined) return;
	const attributesProperty = definition.property;
	if (path.textOf(Part.kind, attributesProperty) !== "init") return null;
	const value = valueExpression(
		path,
		path.field(0, Field.value, attributesProperty)
	);
	const valueType = path.type(value);
	if (valueType !== NodeType.ObjectExpression) {
		if (
			valueType === NodeType.FunctionExpression ||
			valueType === NodeType.ArrowFunctionExpression
		) {
			return;
		}
		const evaluated = parser.evaluateExpression(parser.nodeOfPath(path, value));
		return isPrimitive(evaluated) ? undefined : null;
	}
	const attributes = lastDefinitions(parser, path, value);
	if (attributes.lastUnknown !== -1) return null;
	if (attributes.definitions.size === 0) return;
	/** @type {ImportAttributes} */
	const result = {};
	for (const [name, { property }] of attributes.definitions) {
		if (path.textOf(Part.kind, property) !== "init") return null;
		const attribute = parser.evaluateExpression(
			parser.nodeOfPath(path, path.field(0, Field.value, property))
		);
		if (attribute.isString()) {
			result[name] = /** @type {string} */ (attribute.string);
		} else if (!isPrimitive(attribute)) {
			return null;
		}
	}
	if (!definitions.has("with")) result._isLegacyAssert = true;
	return result;
};

class ImportParserPlugin {
	/**
	 * Creates an instance of ImportParserPlugin.
	 * @param {JavascriptParserOptions} options options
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
		parser.hooks.collectDestructuringAssignmentProperties.tap(
			{ name: PLUGIN_NAME, path: true },
			(path, node) => {
				if (path.type(node) === NodeType.ImportExpression) return true;
				const nameInfo = parser.getNameForExpression(
					parser.nodeOfPath(path, node)
				);
				if (
					nameInfo &&
					isVariableInfo(nameInfo.rootInfo) &&
					nameInfo.rootInfo.name &&
					parser.getTagData(nameInfo.rootInfo.name, dynamicImportTag)
				) {
					return true;
				}
			}
		);
		// every declarator reaches this tap, so it reads ids: only a match needs objects
		parser.hooks.preDeclarator.tap(
			{ name: PLUGIN_NAME, path: true },
			(path, decl) => {
				const init = path.field(0, Field.init, decl);
				if (init === 0 || path.type(init) !== NodeType.AwaitExpression) return;
				const argument = path.field(0, Field.argument, init);
				const id = path.field(0, Field.id, decl);
				if (
					path.type(argument) !== NodeType.ImportExpression ||
					path.type(id) !== NodeType.Identifier
				) {
					return;
				}
				const name = path.name(id);
				parser.defineVariable(name);
				tagDynamicImportReferenced(parser, path, argument, name);
			}
		);
		parser.hooks.expression
			.for(dynamicImportTag)
			.tap({ name: PLUGIN_NAME, path: true }, (path, node) => {
				const settings = /** @type {ImportSettings} */ (parser.currentTagData);
				const referencedPropertiesInDestructuring =
					parser.destructuringAssignmentPropertiesFor(
						parser.nodeOfPath(path, node)
					);
				if (referencedPropertiesInDestructuring) {
					/** @type {ReferencedSpecifiers} */
					const refsInDestructuring = [];
					traverseDestructuringAssignmentProperties(
						referencedPropertiesInDestructuring,
						(stack) => refsInDestructuring.push(stack.map((p) => p.id))
					);
					for (const ids of refsInDestructuring) {
						settings.references.push(ids);
					}
				} else {
					settings.references.push([]);
				}
				return true;
			});
		parser.hooks.expressionMemberChain
			.for(dynamicImportTag)
			.tap(
				{ name: PLUGIN_NAME, path: true },
				(_path, _expression, members, membersOptionals) => {
					const settings = /** @type {ImportSettings} */ (
						parser.currentTagData
					);
					const ids = getNonOptionalPart(members, membersOptionals);
					settings.references.push(ids);
					return true;
				}
			);
		parser.hooks.callMemberChain
			.for(dynamicImportTag)
			.tap(
				{ name: PLUGIN_NAME, path: true },
				(path, expression, members, membersOptionals) => {
					const settings = /** @type {ImportSettings} */ (
						parser.currentTagData
					);
					const ids = getNonOptionalPart(members, membersOptionals);
					settings.references.push(
						ids.length === 0 || ids.length < members.length
							? ids
							: {
									names: ids,
									namespaceObjectAsContext: Boolean(
										this.options.strictThisContextOnImports
									)
								}
					);
					const count = path.fieldCount(Field.arguments, expression);
					for (let i = 0; i < count; i++) {
						parser.walkExpression(
							parser.nodeOfPath(
								path,
								path.field(i, Field.arguments, expression)
							)
						);
					}
					return true;
				}
			);
		// read by id; only a second argument or a `then` callback needs objects
		parser.hooks.importCall.tap(
			{ name: PLUGIN_NAME, path: true },
			(path, node, importThenNode) => {
				const expr = parser.nodeOfPath(path, node);
				const range = path.range(node);
				const optionsNode = path.field(0, Field.options, node);
				const param = evaluateRequest(
					parser,
					parser.nodeOfPath(path, path.field(0, Field.source, node))
				);

				/** @type {null | string} */
				let chunkName = null;
				let mode = /** @type {ContextMode} */ (this.options.dynamicImportMode);
				/** @type {null | RegExp} */
				let include = null;
				/** @type {null | RegExp} */
				let exclude = null;
				/** @type {null | ReferencedSpecifiers} */
				let exports = null;
				/** @type {RawChunkGroupOptions} */
				const groupOptions = {};

				const {
					dynamicImportPreload,
					dynamicImportCssPreload,
					dynamicImportPrefetch,
					dynamicImportFetchPriority
				} = this.options;
				if (
					dynamicImportPreload !== undefined &&
					dynamicImportPreload !== false
				) {
					groupOptions.preloadOrder =
						dynamicImportPreload === true ? 0 : dynamicImportPreload;
				}
				if (
					dynamicImportCssPreload !== undefined &&
					dynamicImportCssPreload !== false
				) {
					groupOptions.cssPreloadOrder =
						dynamicImportCssPreload === true ? 0 : dynamicImportCssPreload;
				}
				if (
					dynamicImportPrefetch !== undefined &&
					dynamicImportPrefetch !== false
				) {
					groupOptions.prefetchOrder =
						dynamicImportPrefetch === true ? 0 : dynamicImportPrefetch;
				}
				if (
					dynamicImportFetchPriority !== undefined &&
					dynamicImportFetchPriority !== false
				) {
					groupOptions.fetchPriority = dynamicImportFetchPriority;
				}

				const { options: importOptions, errors: commentErrors } =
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

				const phase = createGetImportPhase(
					this.options.deferImport,
					this.options.sourceImport
				)(parser, node, () => importOptions, path);

				if (importOptions) {
					if (importOptions.webpackIgnore !== undefined) {
						if (typeof importOptions.webpackIgnore !== "boolean") {
							parser.state.module.addWarning(
								new (getUnsupportedFeatureWarning())(
									`\`webpackIgnore\` expected a boolean, but received: ${String(importOptions.webpackIgnore)}.`,
									parser.getLocation(expr)
								)
							);
						} else if (importOptions.webpackIgnore) {
							// Do not instrument `import()` if `webpackIgnore` is `true`
							return false;
						}
					}
					if (importOptions.webpackChunkName !== undefined) {
						if (typeof importOptions.webpackChunkName !== "string") {
							parser.state.module.addWarning(
								new (getUnsupportedFeatureWarning())(
									`\`webpackChunkName\` expected a string, but received: ${String(importOptions.webpackChunkName)}.`,
									parser.getLocation(expr)
								)
							);
						} else {
							chunkName = importOptions.webpackChunkName;
						}
					}
					if (importOptions.webpackMode !== undefined) {
						if (typeof importOptions.webpackMode !== "string") {
							parser.state.module.addWarning(
								new (getUnsupportedFeatureWarning())(
									`\`webpackMode\` expected a string, but received: ${String(importOptions.webpackMode)}.`,
									parser.getLocation(expr)
								)
							);
						} else {
							mode = /** @type {ContextMode} */ (importOptions.webpackMode);
						}
					}
					if (importOptions.webpackPrefetch !== undefined) {
						if (importOptions.webpackPrefetch === true) {
							groupOptions.prefetchOrder = 0;
						} else if (typeof importOptions.webpackPrefetch === "number") {
							groupOptions.prefetchOrder = importOptions.webpackPrefetch;
						} else {
							parser.state.module.addWarning(
								new (getUnsupportedFeatureWarning())(
									`\`webpackPrefetch\` expected true or a number, but received: ${String(importOptions.webpackPrefetch)}.`,
									parser.getLocation(expr)
								)
							);
						}
					}
					if (importOptions.webpackPreload !== undefined) {
						if (importOptions.webpackPreload === true) {
							groupOptions.preloadOrder = 0;
						} else if (typeof importOptions.webpackPreload === "number") {
							groupOptions.preloadOrder = importOptions.webpackPreload;
						} else {
							parser.state.module.addWarning(
								new (getUnsupportedFeatureWarning())(
									`\`webpackPreload\` expected true or a number, but received: ${String(importOptions.webpackPreload)}.`,
									parser.getLocation(expr)
								)
							);
						}
					}
					if (importOptions.webpackFetchPriority !== undefined) {
						if (
							typeof importOptions.webpackFetchPriority === "string" &&
							["high", "low", "auto"].includes(
								importOptions.webpackFetchPriority
							)
						) {
							groupOptions.fetchPriority =
								/** @type {"low" | "high" | "auto"} */
								(importOptions.webpackFetchPriority);
						} else {
							parser.state.module.addWarning(
								new (getUnsupportedFeatureWarning())(
									`\`webpackFetchPriority\` expected true or "low", "high" or "auto", but received: ${String(importOptions.webpackFetchPriority)}.`,
									parser.getLocation(expr)
								)
							);
						}
					}
					if (importOptions.webpackInclude !== undefined) {
						if (
							!importOptions.webpackInclude ||
							!(importOptions.webpackInclude instanceof RegExp)
						) {
							parser.state.module.addWarning(
								new (getUnsupportedFeatureWarning())(
									`\`webpackInclude\` expected a regular expression, but received: ${String(importOptions.webpackInclude)}.`,
									parser.getLocation(expr)
								)
							);
						} else {
							include = importOptions.webpackInclude;
						}
					}
					if (importOptions.webpackExclude !== undefined) {
						if (
							!importOptions.webpackExclude ||
							!(importOptions.webpackExclude instanceof RegExp)
						) {
							parser.state.module.addWarning(
								new (getUnsupportedFeatureWarning())(
									`\`webpackExclude\` expected a regular expression, but received: ${String(importOptions.webpackExclude)}.`,
									parser.getLocation(expr)
								)
							);
						} else {
							exclude = importOptions.webpackExclude;
						}
					}
					if (importOptions.webpackExports !== undefined) {
						if (!(
							typeof importOptions.webpackExports === "string" ||
							(Array.isArray(importOptions.webpackExports) &&
								importOptions.webpackExports.every(
									(item) => typeof item === "string"
								))
						)) {
							parser.state.module.addWarning(
								new (getUnsupportedFeatureWarning())(
									`\`webpackExports\` expected a string or an array of strings, but received: ${String(importOptions.webpackExports)}.`,
									parser.getLocation(expr)
								)
							);
						} else if (typeof importOptions.webpackExports === "string") {
							exports = [[importOptions.webpackExports]];
						} else {
							exports = exportsFromEnumerable(importOptions.webpackExports);
						}
					}
					// `worker` is an internal entry option set only for workers
					if (
						importOptions.webpackEntryOptions !== undefined &&
						typeof importOptions.webpackEntryOptions === "object" &&
						importOptions.webpackEntryOptions !== null &&
						"worker" in importOptions.webpackEntryOptions &&
						importOptions.webpackEntryOptions.worker !== undefined
					) {
						parser.state.module.addWarning(
							new (getUnsupportedFeatureWarning())(
								"`worker` entry option is not supported in `import()`, it only applies to workers (e.g. `new Worker(new URL(...))`).",
								parser.getLocation(expr)
							)
						);
					}
				}

				if (
					mode !== "lazy" &&
					mode !== "lazy-once" &&
					mode !== "eager" &&
					mode !== "weak"
				) {
					parser.state.module.addWarning(
						new (getUnsupportedFeatureWarning())(
							`\`webpackMode\` expected 'lazy', 'lazy-once', 'eager' or 'weak', but received: ${mode}.`,
							parser.getLocation(expr)
						)
					);
					mode = "lazy";
				}

				const referencedPropertiesInDestructuring =
					parser.destructuringAssignmentPropertiesFor(expr);
				const state = getState(parser, path);
				const referencedPropertiesInMember = state.get(node);
				const fulfilledNamespaceObj =
					importThenNode === 0
						? 0
						: getFulfilledCallbackNamespaceNode(path, importThenNode);
				if (
					referencedPropertiesInDestructuring ||
					referencedPropertiesInMember ||
					fulfilledNamespaceObj !== 0
				) {
					if (exports) {
						parser.state.module.addWarning(
							new (getUnsupportedFeatureWarning())(
								"You don't need `webpackExports` if the usage of dynamic import is statically analyse-able. You can safely remove the `webpackExports` magic comment.",
								parser.getLocation(expr)
							)
						);
					}

					if (referencedPropertiesInDestructuring) {
						/** @type {ReferencedSpecifiers} */
						const refsInDestructuring = [];
						traverseDestructuringAssignmentProperties(
							referencedPropertiesInDestructuring,
							(stack) => refsInDestructuring.push(stack.map((p) => p.id))
						);

						exports = refsInDestructuring;
					} else if (referencedPropertiesInMember) {
						exports = referencedPropertiesInMember;
					} else {
						/** @type {ReferencedSpecifiers} */
						const references = [];
						state.set(node, references);

						exports = references;
					}
				}

				// only a second argument holds attributes, the rest read none
				let attributes =
					optionsNode === 0
						? undefined
						: getImportCallAttributes(parser, path, optionsNode);
				/** @type {DependencyLocation | undefined} */
				let unknownAttributesLoc;
				if (attributes === null) {
					attributes = undefined;
					unknownAttributesLoc = parser.getLocation(
						parser.nodeOfPath(path, optionsNode)
					);
				}
				const warnUnknownAttributes = () => {
					if (unknownAttributesLoc !== undefined) {
						parser.state.module.addWarning(
							ImportDependency.createUnknownAttributesWarning(
								unknownAttributesLoc
							)
						);
					} else if (attributes !== undefined) {
						getAttributesHelper().warnUnhandledAttributes(
							parser.state,
							attributes,
							parser.getLocation(parser.nodeOfPath(path, optionsNode))
						);
					}
				};
				// a second argument that isn't a static attributes object stays in
				// the output: it is evaluated and validated at runtime, per spec
				const runtimeOptions =
					optionsNode !== 0 && !isStaticStringAttributes(path, optionsNode);

				// `import(a ? "./x" : "./y")` becomes one import per branch, as would a
				// side-effect test folding it to one request; `webpackInclude` and
				// `webpackExclude` ask for the filtered context instead.
				const conditionalRequests =
					include === null &&
					exclude === null &&
					(param.isConditional()
						? /** @type {BasicEvaluatedExpression[]} */ (param.options).every(
								(option) => option.isString()
							)
						: param.isString() && param.couldHaveSideEffects());
				if (param.isString() || conditionalRequests) {
					if (runtimeOptions) {
						parser.walkExpression(parser.nodeOfPath(path, optionsNode));
					}
					/** @type {AsyncDependenciesBlock | undefined} */
					let lazyOnceBlock;
					/**
					 * Adds the dependency importing one request in the current mode.
					 * @param {string} request the request
					 * @param {Range} requestRange the code the import's promise replaces
					 * @param {number=} index the conditional request index
					 * @param {boolean=} preserveExpression true to keep the request expression evaluated before the import
					 * @returns {void}
					 */
					const addImport = (
						request,
						requestRange,
						index,
						preserveExpression = false
					) => {
						if (mode === "eager") {
							const dep = new ImportEagerDependency(
								request,
								requestRange,
								exports,
								phase,
								attributes
							);
							if (runtimeOptions) dep.optionsRange = path.range(optionsNode);
							if (preserveExpression) dep.preserveExpression = true;
							parser.state.current.addDependency(dep);
							warnUnknownAttributes();
						} else if (mode === "weak") {
							const dep = new ImportWeakDependency(
								request,
								requestRange,
								exports,
								phase,
								attributes
							);
							if (runtimeOptions) dep.optionsRange = path.range(optionsNode);
							if (preserveExpression) dep.preserveExpression = true;
							parser.state.current.addDependency(dep);
							warnUnknownAttributes();
						} else {
							// `set loc` copies the numbers, so the block and its dependency
							// can share one location object.
							const loc = parser.getLocation(expr);
							// "lazy-once" loads every branch in the one chunk of one block
							let depBlock = lazyOnceBlock;
							if (depBlock === undefined) {
								depBlock = new AsyncDependenciesBlock(
									{
										...groupOptions,
										name:
											mode === "lazy" && index !== undefined && chunkName
												? chunkName
														.replace(/\[index\]/g, String(index))
														.replace(/\[request\]/g, Template.toPath(request))
												: chunkName
									},
									loc,
									request
								);
								parser.state.current.addBlock(depBlock);
								if (mode === "lazy-once") lazyOnceBlock = depBlock;
							}
							const dep = new ImportDependency(
								request,
								requestRange,
								exports,
								phase,
								attributes
							);
							if (runtimeOptions) {
								dep.optionsRange = path.range(optionsNode);
							}
							if (preserveExpression) dep.preserveExpression = true;
							dep.loc = loc;
							dep.optional = Boolean(parser.scope.inTry);
							depBlock.addDependency(dep);
							ESMImportGuard.attachDependencyGuards(parser, dep);
							// a guarded import may turn out dead, so it warns once that is known
							if (dep.branchGuards === undefined) {
								warnUnknownAttributes();
							} else if (unknownAttributesLoc !== undefined) {
								dep.unknownAttributesLoc = unknownAttributesLoc;
							} else if (attributes !== undefined) {
								dep.attributesLoc = parser.getLocation(
									parser.nodeOfPath(path, optionsNode)
								);
							}
						}
					};
					if (conditionalRequests) {
						const sourceNode = path.field(0, Field.source, node);
						const sourceRange = path.range(sourceNode);
						const loc = parser.getLocation(expr);
						const open = new ConstDependency(
							parser.isAsiPosition(range[0]) ? ";(" : "(",
							[range[0], sourceRange[0]]
						);
						open.loc = loc;
						parser.state.module.addPresentationalDependency(open);
						// Runtime options call only the selected branch's import function,
						// after the request's tests and before the module starts loading.
						const close = new ConstDependency(runtimeOptions ? ")((" : ")", [
							sourceRange[1],
							runtimeOptions ? path.range(optionsNode)[0] : range[1]
						]);
						close.loc = loc;
						parser.state.module.addPresentationalDependency(close);
						if (runtimeOptions) {
							const end = new ConstDependency("))", [
								path.range(optionsNode)[1],
								range[1]
							]);
							end.loc = loc;
							parser.state.module.addPresentationalDependency(end);
						}
						/** @type {ConditionalRequest[]} */
						const requests = [];
						walkConditionalRequest(parser, path, sourceNode, requests);
						const options = param.isConditional()
							? /** @type {BasicEvaluatedExpression[]} */ (param.options)
							: [param];
						// An option's range spans what folded it, as a constant test,
						// so each import replaces only its request's own node.
						for (let i = 0; i < options.length; i++) {
							const { range: requestRange, preserveExpression } = requests[i];
							addImport(
								/** @type {string} */ (options[i].string),
								requestRange,
								i,
								preserveExpression
							);
						}
					} else {
						addImport(/** @type {string} */ (param.string), range);
					}
				} else {
					if (mode === "weak") {
						mode = "async-weak";
					}

					const dep = ContextDependencyHelpers.create(
						ImportContextDependency,
						range,
						param,
						expr,
						this.options,
						{
							chunkName,
							groupOptions,
							include,
							exclude,
							mode,
							namespaceObject: parser.state.module.buildMeta.strictHarmonyModule
								? "strict"
								: true,
							typePrefix: "import()",
							category: "esm",
							referencedExports: exports,
							attributes,
							phase
						},
						parser
					);
					if (!dep) return;
					warnUnknownAttributes();
					// The context module ignores the options argument, but the spec
					// evaluates it, so anything but a static attributes object stays.
					if (runtimeOptions) {
						/** @type {ImportContextDependency} */ (dep).optionsRange =
							path.range(optionsNode);
						parser.walkExpression(parser.nodeOfPath(path, optionsNode));
					}
					dep.loc = parser.getLocation(expr);
					dep.optional = Boolean(parser.scope.inTry);
					parser.state.current.addDependency(dep);
				}

				if (importThenNode !== 0) {
					let first = 0;
					if (fulfilledNamespaceObj !== 0) {
						first = 1;
						const callback = path.field(0, Field.arguments, importThenNode);
						walkImportThenFulfilledCallbackNode(
							parser,
							path,
							node,
							callback,
							fulfilledNamespaceObj
						);
					}
					const count = path.fieldCount(Field.arguments, importThenNode);
					for (let i = first; i < count; i++) {
						parser.walkExpression(
							parser.nodeOfPath(
								path,
								path.field(i, Field.arguments, importThenNode)
							)
						);
					}
				}

				return true;
			}
		);
	}
}

module.exports = ImportParserPlugin;
module.exports.getImportCallAttributes = getImportCallAttributes;
