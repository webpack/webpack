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
const walkConditionalRequest = require("../helpers/walkConditionalRequest");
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
/** @import { DependencyLocation, ReferencedCall, ReferencedSpecifiers } from "../../graph/Dependency.js" */
/** @import { TreeValue } from "../../javascript/syntax-parser.js" */
/**
 * @import JavascriptParser, {
 * 	DestructuringAssignmentProperties,
 * 	ImportAttributes,
 * 	ImportExpression,
 * 	JavascriptNodeReader,
 * 	JavascriptParserState, Range, Tag
 * } from "../../javascript/JavascriptParser.js"
 */
/** @import BasicEvaluatedExpression from "../../javascript/BasicEvaluatedExpression.js" */

/**
 * The tag data of a binding a dynamic `import()` resolves to.
 */
class DynamicImportSettings {
	/**
	 * @param {ReferencedSpecifiers} references the specifiers read off the binding
	 * @param {JavascriptNodeReader} path the reader of the `import()` expression
	 * @param {number} node the `import()` expression
	 */
	constructor(references, path, node) {
		/** @type {ReferencedSpecifiers} */
		this.references = references;
		/**
		 * The `import()` expression's id in the parse.
		 * @type {number}
		 */
		this.node = node;
		/** @type {JavascriptNodeReader} */
		this._path = path;
	}

	/**
	 * @deprecated use `node`, the expression's id
	 * @returns {ImportExpression} the `import()` expression
	 */
	get expression() {
		// TODO in the next major release: remove, `node` replaces it
		return /** @type {ImportExpression} */ (this._path.object(this.node));
	}
}

/** @typedef {DynamicImportSettings} ImportSettings */

/**
 * An export a destructuring pattern reads off an `import()`.
 * @typedef {object} DestructuredExport
 * @property {string[]} exportPath the path of the export
 * @property {string | undefined} name the tagged variable bound to it, undefined for any other target
 * @property {ReferencedSpecifiers} reads the specifiers read off the variable
 * @property {ReferencedSpecifiers} references the references of the `import()`
 */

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
 * @returns {ReferencedSpecifiers} the references of the import expression
 */
function tagDynamicImportReferenced(parser, path, importCall, variableName) {
	const state = getState(parser, path);
	/** @type {ReferencedSpecifiers} */
	const references = state.get(importCall) || [];
	state.set(importCall, references);
	parser.tagVariable(
		variableName,
		dynamicImportTag,
		new DynamicImportSettings(references, path, importCall)
	);
	return references;
}

/**
 * Collects the exports a destructuring pattern reads, tagging the plain
 * variables bound to them.
 * @param {JavascriptParser} parser javascript parser
 * @param {JavascriptNodeReader} path the reader of the pattern
 * @param {number} importCall the import expression
 * @param {number} pattern the object pattern
 * @param {DestructuringAssignmentProperties} properties the properties of the pattern
 * @param {ReferencedSpecifiers} references the references of the import expression
 * @param {DestructuredExport[]} destructuredExports the list to add to
 * @param {string[]=} parentPath the export path of the pattern
 * @returns {void}
 */
function collectDestructuredExports(
	parser,
	path,
	importCall,
	pattern,
	properties,
	references,
	destructuredExports,
	parentPath = []
) {
	let index = 0;
	for (const property of properties) {
		const target = path.field(
			0,
			Field.value,
			path.field(index++, Field.properties, pattern)
		);
		const type = path.type(target);
		const exportPath = [...parentPath, property.id];
		if (property.pattern && property.pattern.size > 0) {
			if (type === NodeType.ObjectPattern) {
				collectDestructuredExports(
					parser,
					path,
					importCall,
					target,
					property.pattern,
					references,
					destructuredExports,
					exportPath
				);
			} else {
				traverseDestructuringAssignmentProperties(property.pattern, (stack) =>
					destructuredExports.push({
						exportPath: [...exportPath, ...stack.map((p) => p.id)],
						name: undefined,
						reads: [],
						references
					})
				);
			}
			continue;
		}
		/** @type {ReferencedSpecifiers} */
		const reads = [];
		/** @type {string | undefined} */
		let name;
		if (type === NodeType.Identifier) {
			const variableName = path.name(target);
			if (parser.hooks.pattern.get(variableName) === undefined) {
				parser.defineVariable(variableName);
				if (parser.getTagData(variableName, dynamicImportTag) === undefined) {
					name = variableName;
					parser.tagVariable(
						name,
						dynamicImportTag,
						new DynamicImportSettings(reads, path, importCall)
					);
				}
			}
		}
		destructuredExports.push({ exportPath, name, reads, references });
	}
}

/**
 * Adds a path in front of a member read or call.
 * @param {string[]} exportPath the path
 * @param {string[] | ReferencedCall} specifier member read or call
 * @returns {string[] | ReferencedCall} the prefixed member read or call
 */
const prefixReferencedSpecifier = (exportPath, specifier) =>
	Array.isArray(specifier)
		? [...exportPath, ...specifier]
		: {
				names: [...exportPath, ...specifier.names],
				namespaceObjectAsContext: specifier.namespaceObjectAsContext
			};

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
 * Whether a function may read its own `arguments`, itself or from an arrow
 * function in it; any other name spelled so counts too.
 * @param {JavascriptNodeReader} path the reader of the function
 * @param {number} fn the function
 * @returns {boolean} true when it may, never for an arrow function
 */
const readsOwnArguments = (path, fn) => {
	if (path.type(fn) === NodeType.ArrowFunctionExpression) return false;
	/** @type {number[]} */
	const stack = [];
	path.pushChildren(fn, stack);
	while (stack.length !== 0) {
		const node = /** @type {number} */ (stack.pop());
		const type = path.type(node);
		if (type === NodeType.Identifier) {
			if (path.name(node) === "arguments") return true;
		} else if (
			type !== NodeType.FunctionExpression &&
			type !== NodeType.FunctionDeclaration
		) {
			path.pushChildren(node, stack);
		}
	}
	return false;
};

/**
 * `walkImportThenFulfilledCallback` for the tree walk, by id: the callback is
 * scoped and walked as `inFunctionScope` and the walk of a function do it.
 * @param {JavascriptParser} parser javascript parser
 * @param {JavascriptNodeReader} path the parse's tree
 * @param {number} importCallNode the import expression
 * @param {number} callback the fulfilled callback
 * @param {number} namespaceObjArg its namespace parameter
 * @param {DestructuredExport[]} destructuredExports the list its destructured exports are added to
 * @returns {boolean} false when a rest element or an unknown key can read any export
 */
function walkImportThenFulfilledCallbackNode(
	parser,
	path,
	importCallNode,
	callback,
	namespaceObjArg,
	destructuredExports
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
	let listed = true;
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
			collectDestructuredExports(
				parser,
				path,
				importCallNode,
				namespaceObjArg,
				referencedPropertiesInDestructuring,
				/** @type {ReferencedSpecifiers} */
				(getState(parser, path).get(importCallNode)),
				destructuredExports
			);
		} else {
			listed = false;
		}
	}
	for (let i = 0; i < paramCount; i++) {
		parser.walkPattern(path.field(i, Field.params, callback));
	}
	const body = path.field(0, Field.body, callback);
	if (path.type(body) === NodeType.BlockStatement) {
		parser._detectModeNode(body);
		const prev = parser._prevStatement;
		parser._preWalkScope(body);
		parser._prevStatement = prev;
		parser.walkStatement(body);
	} else {
		parser.walkExpression(body);
	}
	parser.scope = oldScope;
	parser.scope.topLevelScope = wasTopLevel;
	return listed;
}

/**
 * Exports from enumerable.
 * @template T
 * @param {Iterable<T>} enumerable enumerable
 * @returns {T[][]} array of array
 */
const exportsFromEnumerable = (enumerable) =>
	Array.from(enumerable, (e) => [e]);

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
	const key = parser.evaluateExpression(path.field(0, Field.key, property));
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
		const value = parser.evaluateExpression(options);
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
		const evaluated = parser.evaluateExpression(value);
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
			path.field(0, Field.value, property)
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
		/** @type {DestructuredExport[]} */
		let destructuredExports = [];
		/** @type {{ name: string, references: ReferencedSpecifiers }[]} */
		let namespaceVariables = [];
		/** @type {Set<string>} */
		let exportedVariables = new Set();
		let usesEval = false;
		parser.hooks.program.tap({ name: PLUGIN_NAME, path: true }, () => {
			destructuredExports = [];
			namespaceVariables = [];
			exportedVariables = new Set();
			usesEval = false;
		});
		parser.hooks.call.for("eval").tap({ name: PLUGIN_NAME, path: true }, () => {
			usesEval = true;
		});
		parser.hooks.exportSpecifier.tap(
			{ name: PLUGIN_NAME, stage: -10, path: true },
			(_path, _statement, id) => {
				exportedVariables.add(id);
			}
		);
		parser.hooks.finish.tap({ name: PLUGIN_NAME, path: true }, () => {
			for (const { name, references } of namespaceVariables) {
				if (exportedVariables.has(name)) references.push([]);
			}
			for (const {
				exportPath,
				name,
				reads,
				references
			} of destructuredExports) {
				if (
					name === undefined ||
					usesEval ||
					exportedVariables.has(name) ||
					reads.length === 0 ||
					reads.some((read) => Array.isArray(read) && read.length === 0)
				) {
					references.push(exportPath);
				} else {
					for (const read of reads) {
						references.push(prefixReferencedSpecifier(exportPath, read));
					}
				}
			}
		});
		parser.hooks.collectDestructuringAssignmentProperties.tap(
			{ name: PLUGIN_NAME, path: true },
			(path, node) => {
				if (path.type(node) === NodeType.ImportExpression) return true;
				const nameInfo = parser.getNameForExpression(node);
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
				if (path.type(argument) !== NodeType.ImportExpression) return;
				const id = path.field(0, Field.id, decl);
				if (path.type(id) !== NodeType.Identifier) {
					const properties =
						parser.destructuringAssignmentPropertiesFor(argument);
					if (properties) {
						/** @type {ReferencedSpecifiers} */
						const references = [];
						getState(parser, path).set(argument, references);
						collectDestructuredExports(
							parser,
							path,
							argument,
							id,
							properties,
							references,
							destructuredExports
						);
					}
					return;
				}
				const name = path.name(id);
				parser.defineVariable(name);
				namespaceVariables.push({
					name,
					references: tagDynamicImportReferenced(parser, path, argument, name)
				});
			}
		);
		parser.hooks.expression
			.for(dynamicImportTag)
			.tap({ name: PLUGIN_NAME, path: true }, (path, node) => {
				const settings = /** @type {ImportSettings} */ (parser.currentTagData);
				const referencedPropertiesInDestructuring =
					parser.destructuringAssignmentPropertiesFor(node);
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
					settings.references.push(
						parser.scope.inTaggedTemplateTag
							? {
									names: members,
									namespaceObjectAsContext: Boolean(
										this.options.strictThisContextOnImports
									)
								}
							: getNonOptionalPart(members, membersOptionals)
					);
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
						parser.walkExpression(path.field(i, Field.arguments, expression));
					}
					return true;
				}
			);
		// read by id; only a second argument or a `then` callback needs objects
		parser.hooks.importCall.tap(
			{ name: PLUGIN_NAME, path: true },
			(path, node, importThenNode) => {
				const expr = node;
				const range = path.range(node);
				const optionsNode = path.field(0, Field.options, node);
				const param = evaluateRequest(
					parser,
					path.field(0, Field.source, node)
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
						} else if (importOptions.webpackPrefetch === false) {
							delete groupOptions.prefetchOrder;
						} else {
							parser.state.module.addWarning(
								new (getUnsupportedFeatureWarning())(
									`\`webpackPrefetch\` expected a boolean or a number, but received: ${String(importOptions.webpackPrefetch)}.`,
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
						} else if (importOptions.webpackPreload === false) {
							delete groupOptions.preloadOrder;
							// No comment of its own turns the CSS-only preload off.
							delete groupOptions.cssPreloadOrder;
						} else {
							parser.state.module.addWarning(
								new (getUnsupportedFeatureWarning())(
									`\`webpackPreload\` expected a boolean or a number, but received: ${String(importOptions.webpackPreload)}.`,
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
						} else if (importOptions.webpackFetchPriority === false) {
							delete groupOptions.fetchPriority;
						} else {
							parser.state.module.addWarning(
								new (getUnsupportedFeatureWarning())(
									`\`webpackFetchPriority\` expected "low", "high", "auto" or false, but received: ${String(importOptions.webpackFetchPriority)}.`,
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
				const declaredExports = exports;
				const warnRedundantExports = () => {
					if (!declaredExports) return;
					parser.state.module.addWarning(
						new (getUnsupportedFeatureWarning())(
							"You don't need `webpackExports` if the usage of dynamic import is statically analyse-able. You can safely remove the `webpackExports` magic comment.",
							parser.getLocation(expr)
						)
					);
				};
				if (
					referencedPropertiesInDestructuring ||
					referencedPropertiesInMember ||
					fulfilledNamespaceObj !== 0
				) {
					// whether a callback's pattern lists its keys shows once it is read
					if (fulfilledNamespaceObj === 0) warnRedundantExports();

					if (referencedPropertiesInMember) {
						exports = referencedPropertiesInMember;
					} else if (referencedPropertiesInDestructuring) {
						/** @type {ReferencedSpecifiers} */
						const refsInDestructuring = [];
						traverseDestructuringAssignmentProperties(
							referencedPropertiesInDestructuring,
							(stack) => refsInDestructuring.push(stack.map((p) => p.id))
						);

						exports = refsInDestructuring;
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
					unknownAttributesLoc = parser.getLocation(optionsNode);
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
							parser.getLocation(optionsNode)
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
						parser.walkExpression(optionsNode);
					}
					/** @type {AsyncDependenciesBlock | undefined} */
					let lazyOnceBlock;
					/**
					 * Adds the dependency importing one request in the current mode.
					 * @param {string} request the request
					 * @param {Range} requestRange the code the import's promise replaces
					 * @param {number=} index the conditional request index
					 * @returns {void}
					 */
					const addImport = (request, requestRange, index) => {
						if (mode === "eager") {
							const dep = new ImportEagerDependency(
								request,
								requestRange,
								exports,
								phase,
								attributes
							);
							if (runtimeOptions) dep.optionsRange = path.range(optionsNode);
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
								dep.attributesLoc = parser.getLocation(optionsNode);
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
						/** @type {Range[]} */
						const requests = [];
						walkConditionalRequest(parser, path, sourceNode, requests);
						const options = param.isConditional()
							? /** @type {BasicEvaluatedExpression[]} */ (param.options)
							: [param];
						// An option's range spans what folded it, as a constant test,
						// so each import replaces only its request's own node.
						for (let i = 0; i < options.length; i++) {
							addImport(
								/** @type {string} */ (options[i].string),
								requests[i],
								i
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
						parser.walkExpression(optionsNode);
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
						const listed = walkImportThenFulfilledCallbackNode(
							parser,
							path,
							node,
							callback,
							fulfilledNamespaceObj,
							destructuredExports
						);
						const references = /** @type {ReferencedSpecifiers} */ (
							state.get(node)
						);
						if (listed) {
							warnRedundantExports();
							// `arguments[0]` is the namespace, so any export can be read off it
							if (readsOwnArguments(path, callback)) references.push([]);
						} else {
							// only the magic comment tells what is read
							references.push(...(declaredExports || [[]]));
						}
					}
					const count = path.fieldCount(Field.arguments, importThenNode);
					for (let i = first; i < count; i++) {
						parser.walkExpression(
							path.field(i, Field.arguments, importThenNode)
						);
					}
				}

				return true;
			}
		);
	}
}

ImportParserPlugin.getImportCallAttributes = getImportCallAttributes;

module.exports = ImportParserPlugin;
