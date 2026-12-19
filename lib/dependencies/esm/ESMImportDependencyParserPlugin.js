/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const ImportedBindingAssignmentError = require("../../errors/ImportedBindingAssignmentError");
const WebpackError = require("../../errors/WebpackError");
const {
	getImportAttributes,
	isVariableInfo
} = require("../../javascript/JavascriptParser");
const { Field, Flag, NodeType, Part } =
	require("../../javascript/syntax").parser;
const { getInnerGraphUtils } = require("../../optimize/InnerGraph");
const memoize = require("../../util/memoize");
const ConstDependency = require("../core/ConstDependency");
const {
	ImportPhaseUtils,
	createGetImportPhase
} = require("../core/ImportPhase");
const ESMAcceptDependency = require("./ESMAcceptDependency");
const ESMAcceptImportDependency = require("./ESMAcceptImportDependency");
const ESMEvaluatedImportSpecifierDependency = require("./ESMEvaluatedImportSpecifierDependency");
const ESMExports = require("./ESMExports");
const ESMImportBareSideEffectDependency = require("./ESMImportBareSideEffectDependency");
const {
	ExportPresenceModes,
	getNonOptionalPart
} = require("./ESMImportDependency");
const {
	attachDependencyGuards,
	isPresentByGuards
} = require("./ESMImportGuard");
const ESMImportSideEffectDependency = require("./ESMImportSideEffectDependency");
const ESMImportSpecifierDependency = require("./ESMImportSpecifierDependency");

const getHotModuleReplacementPlugin = memoize(() =>
	require("../../hmr/HotModuleReplacementPlugin")
);

const getAttributesHelper = memoize(() =>
	require("../helpers/importAttributes")
);

/**
 * @import {
 * 	JavascriptParserOptions
 * } from "../../../declarations/WebpackOptions.js"
 */
/** @import Module from "../../module/Module.js" */
/**
 * @import JavascriptParser, {
 * 	ImportAttributes,
 * 	JavascriptNodeReader,
 * 	Range,
 * 	Members, Tag
 * } from "../../javascript/JavascriptParser.js"
 */
/** @import { Ids, ExportPresenceMode } from "./ESMImportDependency.js" */
/** @import { ImportPhaseType } from "../core/ImportPhase.js" */
/** @import { GuardFrame } from "./ESMImportGuard.js" */

// TODO in the next major release: rename to `esmSpecifierTag`
/** @type {Tag<ESMSettings>} */
const harmonySpecifierTag = Symbol("harmony import");

// Shared placeholder: plain specifier references have no member ranges, so they
// can all reuse one (never-mutated) array instead of allocating per dependency.
/** @type {Range[]} */
const EMPTY_ID_RANGES = [];

/**
 * Defines the harmony settings type used by this module.
 * @typedef {object} ESMSettings
 * @property {Ids} ids
 * @property {string} source
 * @property {number} sourceOrder
 * @property {string} name
 * @property {boolean} await
 * @property {ImportAttributes=} attributes
 * @property {ImportPhaseType} phase
 * @property {boolean} used whether the binding is referenced anywhere
 * @property {ESMImportSideEffectDependency | undefined} dependency the statement's own dependency
 */

/**
 * Whether a destructuring target is the value of a shorthand property, as
 * `a` in `{ a }` or `{ a = 1 }`.
 * @param {JavascriptNodeReader} path the reader
 * @param {number} pattern the pattern holding the target
 * @param {number} target the target identifier
 * @returns {boolean} true when it is a shorthand property's value
 */
const isShorthandPatternTarget = (path, pattern, target) => {
	const stack = [pattern];
	while (stack.length > 0) {
		const node = /** @type {number} */ (stack.pop());
		switch (path.type(node)) {
			case NodeType.ObjectPattern: {
				const count = path.fieldCount(Field.properties, node);
				for (let i = 0; i < count; i++) {
					stack.push(path.field(i, Field.properties, node));
				}
				break;
			}
			case NodeType.Property: {
				const value = path.field(0, Field.value, node);
				if (
					path.flag(Flag.shorthand, node) &&
					(value === target ||
						(path.type(value) === NodeType.AssignmentPattern &&
							path.field(0, Field.left, value) === target))
				) {
					return true;
				}
				stack.push(value);
				break;
			}
			case NodeType.ArrayPattern: {
				const count = path.fieldCount(Field.elements, node);
				for (let i = 0; i < count; i++) {
					const element = path.field(i, Field.elements, node);
					if (element !== 0) stack.push(element);
				}
				break;
			}
			case NodeType.AssignmentPattern:
				stack.push(path.field(0, Field.left, node));
				break;
			case NodeType.RestElement:
				stack.push(path.field(0, Field.argument, node));
				break;
		}
	}
	return false;
};

/**
 * Collects the ranges of member expressions written as targets of a
 * destructuring pattern.
 * @param {JavascriptNodeReader} path the reader
 * @param {number} pattern the destructuring pattern
 * @param {Range[]} ranges target ranges (mutated)
 * @returns {void}
 */
const collectPatternMemberRanges = (path, pattern, ranges) => {
	const stack = [pattern];
	while (stack.length > 0) {
		const node = /** @type {number} */ (stack.pop());
		switch (path.type(node)) {
			case NodeType.MemberExpression:
				ranges.push(path.range(node));
				break;
			case NodeType.ObjectPattern: {
				const count = path.fieldCount(Field.properties, node);
				for (let i = 0; i < count; i++) {
					stack.push(path.field(i, Field.properties, node));
				}
				break;
			}
			case NodeType.Property:
				stack.push(path.field(0, Field.value, node));
				break;
			case NodeType.ArrayPattern: {
				const count = path.fieldCount(Field.elements, node);
				for (let i = 0; i < count; i++) {
					const element = path.field(i, Field.elements, node);
					if (element !== 0) stack.push(element);
				}
				break;
			}
			case NodeType.AssignmentPattern:
				stack.push(path.field(0, Field.left, node));
				break;
			case NodeType.RestElement:
				stack.push(path.field(0, Field.argument, node));
				break;
		}
	}
};

const PLUGIN_NAME = "ESMImportDependencyParserPlugin";

/**
 * Records that an import binding is referenced, so it is not reported as an
 * unused specifier naming a missing export.
 * @param {ESMSettings | undefined} settings settings of the referenced tag
 * @returns {boolean} true when the reference was a harmony import specifier
 */
const markUsed = (settings) => {
	if (!settings) return false;
	settings.used = true;
	return true;
};

/**
 * Gets in operator harmony import info.
 * @param {JavascriptParser} parser the parser
 * @param {number} left left expression, its id in the tree walk
 * @param {number} right right expression, its id in the tree walk
 * @returns {{ leftPart: string, members: Members, settings: ESMSettings } | undefined} info
 */
const getInOperatorHarmonyImportInfo = (parser, left, right) => {
	const leftPartEvaluated = parser.evaluateExpression(left);
	if (leftPartEvaluated.couldHaveSideEffects()) return;
	/** @type {string | undefined} */
	const leftPart = leftPartEvaluated.asString();
	if (!leftPart) return;

	const rightPart = parser.evaluateExpression(right);
	if (!rightPart.isIdentifier()) return;

	const rootInfo = rightPart.rootInfo;
	const root =
		typeof rootInfo === "string"
			? rootInfo
			: isVariableInfo(rootInfo)
				? rootInfo.name
				: undefined;
	if (!root) return;

	/** @type {ESMSettings | undefined} */
	const settings = parser.getTagData(root, harmonySpecifierTag);
	if (!settings) {
		return;
	}
	settings.used = true;

	return {
		leftPart,
		members: /** @type {(() => Members)} */ (rightPart.getMembers)(),
		settings
	};
};

/**
 * Whether the conditional test references an imported binding (so a dependency
 * guard can possibly gate a dead branch). Cheap pre-scan over the test, by id.
 * @param {JavascriptParser} parser the parser
 * @param {JavascriptNodeReader} path the reader of the test's nodes
 * @param {number} node test expression
 * @returns {boolean} true when the test references a harmony import specifier
 */
const findImportSpecifier = (parser, path, node) => {
	switch (path.type(node)) {
		case NodeType.Identifier:
			return markUsed(
				/** @type {ESMSettings | undefined} */
				(parser.getTagData(path.name(node), harmonySpecifierTag))
			);
		case NodeType.UnaryExpression:
			return findImportSpecifier(
				parser,
				path,
				path.field(0, Field.argument, node)
			);
		case NodeType.LogicalExpression:
			return (
				findImportSpecifier(parser, path, path.field(0, Field.left, node)) ||
				findImportSpecifier(parser, path, path.field(0, Field.right, node))
			);
		case NodeType.MemberExpression:
			return findImportSpecifier(
				parser,
				path,
				path.field(0, Field.object, node)
			);
		case NodeType.BinaryExpression:
			// `"x" in ns` presence guard
			return (
				path.textOf(Part.operator, node) === "in" &&
				findImportSpecifier(parser, path, path.field(0, Field.right, node))
			);
		default:
			return false;
	}
};

/**
 * Whether an expression awaits or yields outside a nested function, so it can
 * only be evaluated where it is written.
 * @param {JavascriptNodeReader} path the reader of the expression's nodes
 * @param {number} node the expression
 * @returns {boolean} true when the expression awaits or yields
 */
const suspends = (path, node) => {
	/** @type {number[]} */
	const queue = [node];
	while (queue.length > 0) {
		const current = /** @type {number} */ (queue.pop());
		switch (path.type(current)) {
			case NodeType.FunctionDeclaration:
			case NodeType.FunctionExpression:
			case NodeType.ArrowFunctionExpression:
				break;
			case NodeType.AwaitExpression:
			case NodeType.YieldExpression:
				return true;
			default:
				path.pushChildren(current, queue);
		}
	}
	return false;
};

class ESMImportDependencyParserPlugin {
	/**
	 * Creates an instance of ESMImportDependencyParserPlugin.
	 * @param {JavascriptParserOptions} options options
	 */
	constructor(options) {
		/** @type {JavascriptParserOptions} */
		this.options = options;
		/** @type {ExportPresenceMode} */
		this.exportPresenceMode = ExportPresenceModes.resolveFromOptions(
			options.importExportsPresence,
			options
		);
		/** @type {boolean | undefined} */
		this.strictThisContextOnImports = options.strictThisContextOnImports;
	}

	/**
	 * Gets export presence mode.
	 * @param {JavascriptParser} parser the parser
	 * @param {ESMSettings} settings settings
	 * @param {Ids} ids ids
	 * @returns {ExportPresenceMode} exportPresenceMode
	 */
	getExportPresenceMode(parser, settings, ids) {
		// Guards only apply to namespace imports
		if (settings.ids.length) return this.exportPresenceMode;

		const harmonySettings = /** @type {ESMSettings=} */ (parser.currentTagData);
		if (!harmonySettings) return this.exportPresenceMode;

		if (this.exportPresenceMode === ExportPresenceModes.NONE) {
			return this.exportPresenceMode;
		}

		const stack = parser.state.guardStack;
		if (
			stack !== undefined &&
			isPresentByGuards(parser, stack, harmonySettings.name, ids[0])
		) {
			return ExportPresenceModes.NONE;
		}

		return this.exportPresenceMode;
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {JavascriptParser} parser the parser
	 * @returns {void}
	 */
	apply(parser) {
		const getImportPhase = createGetImportPhase(
			this.options.deferImport,
			this.options.sourceImport
		);

		// Parsers are reused across modules, so all three are reset per program.
		/** @type {ESMSettings[]} */
		const declaredSpecifiers = [];
		/** @type {ESMImportSideEffectDependency | undefined} */
		let lastSideEffectDependency;
		// the references writes to imported bindings land on, by where they start
		// and end; a write's value is walked first and may hold a nested write
		/** @type {Range[] | undefined} */
		let assignmentTargets;
		// written member targets inside a destructuring pattern
		/** @type {Range[] | undefined} */
		let patternAssignmentTargets;
		/** @type {Range | undefined} */
		let collectedPatternRange;

		/**
		 * Whether the node is a reference a write to an imported binding landed
		 * on, which it then stops being.
		 * @param {JavascriptNodeReader} path the reader of the node
		 * @param {number} node the node
		 * @returns {boolean} true when it is that reference
		 */
		const takeAssignmentTarget = (path, node) => {
			if (
				assignmentTargets === undefined &&
				patternAssignmentTargets === undefined
			) {
				return false;
			}
			const start = path.start(node);
			const end = path.end(node);
			if (assignmentTargets !== undefined) {
				for (let i = assignmentTargets.length - 1; i >= 0; i--) {
					const target = assignmentTargets[i];
					if (target[0] === start && target[1] === end) {
						assignmentTargets.splice(i, 1);
						if (assignmentTargets.length === 0) {
							assignmentTargets = undefined;
						}
						return true;
					}
				}
			}
			if (patternAssignmentTargets !== undefined) {
				for (let i = patternAssignmentTargets.length - 1; i >= 0; i--) {
					const target = patternAssignmentTargets[i];
					if (target[0] === start && target[1] === end) {
						patternAssignmentTargets.splice(i, 1);
						if (patternAssignmentTargets.length === 0) {
							patternAssignmentTargets = undefined;
						}
						return true;
					}
				}
			}
			return false;
		};

		/**
		 * Records the reference a write to an imported binding lands on.
		 * @param {Range} range the range of that reference
		 * @returns {void}
		 */
		const addAssignmentTarget = (range) => {
			if (assignmentTargets === undefined) {
				assignmentTargets = [range];
			} else {
				assignmentTargets.push(range);
			}
		};

		// these read no node, so they take the path and make no object
		parser.hooks.program.tap({ name: PLUGIN_NAME, path: true }, () => {
			declaredSpecifiers.length = 0;
			lastSideEffectDependency = undefined;
			assignmentTargets = undefined;
			patternAssignmentTargets = undefined;
			collectedPatternRange = undefined;
			if (!hotAcceptChecked) {
				hotAcceptChecked = true;
				// `HotModuleReplacementPlugin` taps the accept calls of every parser it
				// handles when the parser is made, before the parser reads any module
				const { call } = parser.hooks;
				if (
					call.get("module.hot.accept") !== undefined ||
					call.get("import.meta.webpackHot.accept") !== undefined
				) {
					tapHotAccept();
				}
			}
		});
		parser.hooks.finish.tap({ name: PLUGIN_NAME, path: true }, () => {
			for (const settings of declaredSpecifiers) {
				const dependency = settings.dependency;
				if (dependency === undefined) continue;
				// A namespace import names no export, so no reference site answers for
				// it. Recorded whatever the devtool is: a module the cache restores is
				// never parsed again, and the option reading it is chosen afterwards.
				if (settings.ids.length === 0) {
					if (dependency.namespaceSpecifiers === undefined) {
						dependency.namespaceSpecifiers = [];
					}
					dependency.namespaceSpecifiers.push(settings.name);
					continue;
				}
				if (settings.used) continue;
				if (dependency.unusedSpecifiers === undefined) {
					dependency.unusedSpecifiers = {
						exportPresenceMode: this.exportPresenceMode,
						specifiers: []
					};
				}
				dependency.unusedSpecifiers.specifiers.push([
					settings.ids,
					settings.name
				]);
			}
			declaredSpecifiers.length = 0;
			lastSideEffectDependency = undefined;
			assignmentTargets = undefined;
			patternAssignmentTargets = undefined;
			collectedPatternRange = undefined;
		});

		/**
		 * Gets non optional member chain.
		 * @param {JavascriptNodeReader} path the reader of the node
		 * @param {number} node member expression
		 * @param {number} count count
		 * @returns {number} member expression, `0` when `node` only evaluates to the chain
		 */
		function getNonOptionalMemberChain(path, node, count) {
			while (count--) {
				if (path.type(node) !== NodeType.MemberExpression) return 0;
				node = path.field(0, Field.object, node);
			}
			return node;
		}

		parser.hooks.isPure
			.for("Identifier")
			.tap({ name: PLUGIN_NAME, path: true }, (path, expression) => {
				const name = path.name(expression);
				if (
					parser.isVariableDefined(name) ||
					markUsed(
						/** @type {ESMSettings | undefined} */
						(parser.getTagData(name, harmonySpecifierTag))
					)
				) {
					return true;
				}
			});
		// every import reaches these taps, so they read ids
		parser.hooks.import.tap(
			{ name: PLUGIN_NAME, path: true },
			(path, statement, source) => {
				parser.state.lastESMImportOrder =
					(parser.state.lastESMImportOrder || 0) + 1;
				const range = path.range(statement);
				const clearDep = new ConstDependency(
					parser.isAsiPosition(range[0]) ? ";" : "",
					range
				);
				parser.setLocation(clearDep, range[0], range[1]);
				parser.state.module.addPresentationalDependency(clearDep);
				parser.unsetAsiPosition(range[1]);
				const attributes = getImportAttributes(statement, path);
				if (attributes !== undefined) {
					getAttributesHelper().warnUnhandledAttributes(
						parser.state,
						attributes,
						clearDep.loc
					);
				}
				const phase = getImportPhase(parser, statement, undefined, path);
				const specifierCount = path.fieldCount(Field.specifiers, statement);
				if (
					ImportPhaseUtils.isDefer(phase) &&
					(specifierCount !== 1 ||
						path.type(path.field(0, Field.specifiers, statement)) !==
							NodeType.ImportNamespaceSpecifier)
				) {
					const error = new WebpackError(
						"Deferred import can only be used with `import * as namespace from '...'` syntax."
					);
					error.loc = parser.getLocation({ range }) || undefined;
					parser.state.current.addError(error);
				}

				// A declaration binding nothing was written for what importing produces,
				// which for a module emitting its own file is that file.
				const SideEffectDependency =
					specifierCount === 0
						? ESMImportBareSideEffectDependency
						: ESMImportSideEffectDependency;
				const sideEffectDep = new SideEffectDependency(
					/** @type {string} */ (source),
					parser.state.lastESMImportOrder,
					phase,
					attributes
				);
				parser.setLocation(sideEffectDep, range[0], range[1]);
				parser.state.module.addDependency(sideEffectDep);
				lastSideEffectDependency = sideEffectDep;
				return true;
			}
		);
		parser.hooks.importSpecifier.tap(
			{ name: PLUGIN_NAME, path: true },
			(path, statement, source, id, name) => {
				const ids = id === null ? [] : [id];
				const phase = getImportPhase(parser, statement, undefined, path);
				const settings = /** @type {ESMSettings} */ ({
					name,
					source,
					ids,
					sourceOrder: parser.state.lastESMImportOrder,
					attributes: getImportAttributes(statement, path),
					phase,
					used: false,
					dependency: lastSideEffectDependency
				});
				parser.tagVariable(name, harmonySpecifierTag, settings);
				declaredSpecifiers.push(settings);
				return true;
			}
		);
		// every binary expression reaches this tap, so it reads the operator by id
		parser.hooks.binaryExpression.tap(
			{ name: PLUGIN_NAME, path: true },
			(path, node) => {
				if (path.textOf(Part.operator, node) !== "in") return;
				const info = getInOperatorHarmonyImportInfo(
					parser,
					path.field(0, Field.left, node),
					path.field(0, Field.right, node)
				);
				if (!info) return;
				// A deferred or source binding is a runtime object, so `in` is left
				// to it (a deferred namespace evaluates its module there).
				if (!ImportPhaseUtils.isEvaluation(info.settings.phase)) return;
				const range = path.range(node);

				const { leftPart, members, settings } = info;
				const dep = new ESMEvaluatedImportSpecifierDependency(
					settings.source,
					settings.sourceOrder,
					[...settings.ids, ...members, leftPart],
					settings.name,
					range,
					settings.attributes,
					"in"
				);
				dep.directImport = members.length === 0;
				dep.asiSafe = !parser.isAsiPosition(range[0]);
				dep.loc = parser.getLocation(node);
				parser.state.module.addDependency(dep);
				getInnerGraphUtils(parser.state.compilation).onUsage(
					parser.state,
					(e) => (dep.usedByExports = e)
				);
				return true;
			}
		);
		parser.hooks.collectDestructuringAssignmentProperties.tap(
			{ name: PLUGIN_NAME, path: true },
			(path, node) => {
				const nameInfo = parser.getNameForExpression(node);
				if (
					nameInfo &&
					isVariableInfo(nameInfo.rootInfo) &&
					nameInfo.rootInfo.name &&
					markUsed(
						/** @type {ESMSettings | undefined} */
						(parser.getTagData(nameInfo.rootInfo.name, harmonySpecifierTag))
					)
				) {
					return true;
				}
			}
		);
		/**
		 * The reference a write lands on, which is a pattern for a
		 * destructuring write.
		 * @param {JavascriptNodeReader} path the reader of the node
		 * @param {number} node the construct performing the write
		 * @returns {number} the written reference
		 */
		const writeTargetOf = (path, node) =>
			path.field(
				0,
				path.type(node) === NodeType.UpdateExpression
					? Field.argument
					: Field.left,
				node
			);

		/**
		 * Whether a member write lands on the namespace object itself, which is
		 * read-only. A property of an imported object is an ordinary write.
		 * @param {ESMSettings} settings the specifier's settings
		 * @param {Members} members the member chain
		 * @returns {boolean} true when the write targets a namespace member
		 */
		const isNamespaceMemberWrite = (settings, members) =>
			settings.ids.length === 0 && members.length === 1;

		/**
		 * Keeps the module whole, for a write whose reference the output has no
		 * way to flag.
		 * @returns {void}
		 */
		const bailOutOfConcatenation = () => {
			parser.state.module.buildInfo.moduleConcatenationBailout =
				"assignment to an imported binding";
		};

		/**
		 * Records the write target of an assignment or update to an imported
		 * binding, so the reference walked next renders as a throwing write.
		 * @param {JavascriptNodeReader} path the reader of the node
		 * @param {number} expr the write
		 * @param {number} target the written reference, `0` for none
		 * @returns {void}
		 */
		const markImportedBindingWrite = (path, expr, target) => {
			const settings = /** @type {ESMSettings} */ (parser.currentTagData);
			markUsed(settings);
			// A named import is written through the namespace's getter-only
			// property, which throws on its own. A namespace one is the binding
			// itself, and nothing webpack can emit for it throws, so report it.
			if (settings.ids.length === 0) {
				const error = new ImportedBindingAssignmentError(settings.name);
				error.loc = parser.getLocation(expr);
				parser.state.module.addError(error);
			} else if (target !== 0) {
				addAssignmentTarget(path.range(target));
			} else {
				// A destructuring target emits no reference to flag, so the whole
				// module stays out of concatenation.
				bailOutOfConcatenation();
			}
		};

		// the identifier of an imported binding a destructuring target names
		/** @type {number} */
		let patternTarget = 0;
		parser.hooks.pattern
			.for(harmonySpecifierTag)
			.tap({ name: PLUGIN_NAME, path: true }, (path, node) => {
				patternTarget = node;
			});

		/**
		 * Records a destructuring write to an imported binding; a named one is
		 * walked so it renders as a throwing write and stays the import.
		 * @param {JavascriptNodeReader} path the reader of the node
		 * @param {number} id the write
		 * @param {number} pattern the pattern written
		 * @returns {true | undefined} true when the target was walked
		 */
		const markPatternWrite = (path, id, pattern) => {
			const target = patternTarget;
			patternTarget = 0;
			const settings = /** @type {ESMSettings} */ (parser.currentTagData);
			if (
				target === 0 ||
				settings.ids.length === 0 ||
				path.start(target) < path.start(pattern) ||
				path.end(target) > path.end(pattern)
			) {
				markImportedBindingWrite(path, id, 0);
				return;
			}
			// the module stays whole, its reference to the namespace throws
			markImportedBindingWrite(path, id, 0);
			addAssignmentTarget(path.range(target));
			const inShorthand = parser.scope.inShorthand;
			if (isShorthandPatternTarget(path, pattern, target)) {
				parser.scope.inShorthand = path.name(target);
			}
			parser.walkExpression(target);
			parser.scope.inShorthand = inShorthand;
			return true;
		};

		// writes to an import compare the references they write by id
		parser.hooks.assign
			.for(harmonySpecifierTag)
			.tap({ name: PLUGIN_NAME, path: true }, (path, id) => {
				const left = path.field(0, Field.left, id);
				if (path.type(left) !== NodeType.Identifier) {
					return markPatternWrite(path, id, left);
				}
				patternTarget = 0;
				markImportedBindingWrite(path, id, left);
			});
		parser.hooks.write
			.for(harmonySpecifierTag)
			.tap({ name: PLUGIN_NAME, path: true }, (path, id) => {
				const written = writeTargetOf(path, id);
				const writtenType = path.type(written);
				if (
					writtenType === NodeType.ObjectPattern ||
					writtenType === NodeType.ArrayPattern
				) {
					markPatternWrite(path, id, written);
					return;
				}
				patternTarget = 0;
				const target = writtenType === NodeType.Identifier ? written : 0;
				markImportedBindingWrite(path, id, target);
				// A loop's binding walks nothing on its own, so the reference the
				// write renders as has to be walked here to exist at all.
				if (target === 0 || path.type(id) === NodeType.UpdateExpression) {
					return;
				}
				parser.walkExpression(target);
				return true;
			});
		// A namespace member is written through the reference its member chain
		// emits, so both write forms flag that reference rather than the binding.
		parser.hooks.writeMemberChain
			.for(harmonySpecifierTag)
			.tap({ name: PLUGIN_NAME, path: true }, (path, id, members) => {
				const settings = /** @type {ESMSettings} */ (parser.currentTagData);
				const written = writeTargetOf(path, id);
				// A member of an imported object may be a namespace an `export * as`
				// re-exports, which only the module graph tells apart at render time.
				if (path.type(written) === NodeType.MemberExpression) {
					addAssignmentTarget(path.range(written));
				} else if (isNamespaceMemberWrite(settings, members)) {
					bailOutOfConcatenation();
					const writtenRange = path.range(written);
					if (
						collectedPatternRange === undefined ||
						collectedPatternRange[0] !== writtenRange[0] ||
						collectedPatternRange[1] !== writtenRange[1]
					) {
						collectedPatternRange = writtenRange;
						if (patternAssignmentTargets === undefined) {
							patternAssignmentTargets = [];
						}
						collectPatternMemberRanges(path, written, patternAssignmentTargets);
					}
				}
			});
		// every read of an imported binding reaches these taps, so they read ids
		parser.hooks.expression
			.for(harmonySpecifierTag)
			.tap({ name: PLUGIN_NAME, path: true }, (path, node) => {
				const settings = /** @type {ESMSettings} */ (parser.currentTagData);
				settings.used = true;
				const range = path.range(node);
				const expr = node;
				const dep = new ESMImportSpecifierDependency(
					settings.source,
					settings.sourceOrder,
					settings.ids,
					settings.name,
					range,
					this.exportPresenceMode,
					settings.phase,
					settings.attributes,
					EMPTY_ID_RANGES
				);
				dep.referencedPropertiesInDestructuring =
					parser.destructuringAssignmentPropertiesFor(expr);
				dep.shorthand = parser.scope.inShorthand;
				dep.directImport = true;
				dep.asiSafe = !parser.isAsiPosition(range[0]);
				parser.setLocation(dep, range[0], range[1]);
				dep.call = parser.scope.inTaggedTemplateTag;
				if (takeAssignmentTarget(path, node)) dep.assignment = true;
				parser.state.module.addDependency(dep);
				attachDependencyGuards(parser, dep);
				getInnerGraphUtils(parser.state.compilation).onUsage(
					parser.state,
					(e) => (dep.usedByExports = e)
				);
				return true;
			});
		parser.hooks.expressionMemberChain
			.for(harmonySpecifierTag)
			.tap(
				{ name: PLUGIN_NAME, path: true },
				(path, expression, members, membersOptionals, memberRanges) => {
					const settings =
						/** @type {ESMSettings} */
						(parser.currentTagData);
					settings.used = true;
					// `delete ns.x` keeps its last member: a binding left alone after
					// `delete` is a strict-mode SyntaxError.
					const nonOptionalMembers =
						parser.scope.deleteOperand === expression
							? members.slice(0, -1)
							: getNonOptionalPart(members, membersOptionals);
					const rangeCount =
						memberRanges.length - (members.length - nonOptionalMembers.length);
					// Nothing left to record is the common case, so share one array.
					/** @type {Range[]} */
					const ranges =
						rangeCount > 0
							? memberRanges.slice(0, rangeCount)
							: EMPTY_ID_RANGES;
					const exprNode =
						nonOptionalMembers !== members
							? getNonOptionalMemberChain(
									path,
									expression,
									members.length - nonOptionalMembers.length
								)
							: expression;
					// one that only evaluates to the chain, as `(a ?? b?.c)`, is walked
					if (exprNode === 0) return;
					const expr = exprNode;
					const range = path.range(exprNode);
					const ids = [...settings.ids, ...nonOptionalMembers];
					const dep = new ESMImportSpecifierDependency(
						settings.source,
						settings.sourceOrder,
						ids,
						settings.name,
						range,
						this.getExportPresenceMode(parser, settings, ids),
						settings.phase,
						settings.attributes,
						ranges
					);
					dep.referencedPropertiesInDestructuring =
						parser.destructuringAssignmentPropertiesFor(expr);
					dep.asiSafe = !parser.isAsiPosition(range[0]);
					parser.setLocation(dep, range[0], range[1]);
					if (takeAssignmentTarget(path, expression)) dep.assignment = true;
					parser.state.module.addDependency(dep);
					attachDependencyGuards(parser, dep);
					getInnerGraphUtils(parser.state.compilation).onUsage(
						parser.state,
						(e) => (dep.usedByExports = e)
					);
					return true;
				}
			);
		parser.hooks.callMemberChain
			.for(harmonySpecifierTag)
			// every call of an imported binding reaches this tap, so it reads ids
			.tap(
				{ name: PLUGIN_NAME, path: true },
				(path, expression, members, membersOptionals, memberRanges) => {
					const callee = path.field(0, Field.callee, expression);
					const settings = /** @type {ESMSettings} */ (parser.currentTagData);
					settings.used = true;
					const nonOptionalMembers = getNonOptionalPart(
						members,
						membersOptionals
					);
					const rangeCount =
						memberRanges.length - (members.length - nonOptionalMembers.length);
					// Nothing left to record is the common case, so share one array.
					/** @type {Range[]} */
					const ranges =
						rangeCount > 0
							? memberRanges.slice(0, rangeCount)
							: EMPTY_ID_RANGES;
					const exprNode =
						nonOptionalMembers !== members
							? getNonOptionalMemberChain(
									path,
									callee,
									members.length - nonOptionalMembers.length
								)
							: callee;
					// one that only evaluates to the chain, as `(a ?? b?.c)`, is walked
					if (exprNode === 0) return;
					const range = path.range(exprNode);
					const ids = [...settings.ids, ...nonOptionalMembers];
					const dep = new ESMImportSpecifierDependency(
						settings.source,
						settings.sourceOrder,
						ids,
						settings.name,
						range,
						this.getExportPresenceMode(parser, settings, ids),
						settings.phase,
						settings.attributes,
						ranges
					);
					dep.directImport = members.length === 0;
					dep.call = true;
					dep.asiSafe = !parser.isAsiPosition(range[0]);
					// only in case when we strictly follow the spec we need a special case here
					dep.namespaceObjectAsContext =
						members.length > 0 &&
						/** @type {boolean} */ (this.strictThisContextOnImports);
					parser.setLocation(dep, range[0], range[1]);
					parser.state.module.addDependency(dep);
					attachDependencyGuards(parser, dep);
					const argumentCount = path.fieldCount(Field.arguments, expression);
					for (let i = 0; i < argumentCount; i++) {
						parser.walkExpression(path.field(i, Field.arguments, expression));
					}
					getInnerGraphUtils(parser.state.compilation).onUsage(
						parser.state,
						(e) => (dep.usedByExports = e)
					);
					return true;
				}
			);
		// `[[Set]]` on a Module Namespace returns false without evaluating, yet the
		// member-chain path emits `<importVar>.a.foo`, whose getter evaluates. So
		// only the bare `ns` is walked, leaving `.foo = value` as plain code.
		parser.hooks.assignMemberChain
			.for(harmonySpecifierTag)
			// every member write of an imported binding reaches this tap, so it reads ids
			.tap({ name: PLUGIN_NAME, path: true }, (path, expression, members) => {
				const settings = /** @type {ESMSettings} */ (parser.currentTagData);
				settings.used = true;
				const left = path.field(0, Field.left, expression);
				if (
					ImportPhaseUtils.isDefer(settings.phase) &&
					path.textOf(Part.operator, expression) === "=" &&
					members.length === 1 &&
					path.type(path.field(0, Field.object, left)) === NodeType.Identifier
				) {
					parser.walkExpression(path.field(0, Field.right, expression));
					parser.walkExpression(path.field(0, Field.object, left));
					return true;
				}
				addAssignmentTarget(path.range(left));
			});
		/**
		 * Adds the accept dependencies of a `module.hot.accept` call of a harmony module.
		 * @param {JavascriptNodeReader} path the reader of the node
		 * @param {number} node the callback, or the call when there is none
		 * @param {string[]} requests the accepted requests
		 * @param {boolean} hasCallback whether the call passes a callback
		 * @param {ImportAttributes | undefined} attributes the attributes the call passes
		 * @returns {void}
		 */
		const addAcceptDependencies = (
			path,
			node,
			requests,
			hasCallback,
			attributes
		) => {
			if (!ESMExports.isEnabled(parser.state)) {
				// This is not a harmony module, skip it
				return;
			}
			const loc = parser.getLocation(node);
			const { module } = parser.state;
			const dependencies = requests.map((request) => {
				const dep = new ESMAcceptImportDependency(
					request,
					attributes ||
						getHotModuleReplacementPlugin()._getImportAttributesOfRequest(
							module,
							request
						)
				);
				dep.loc = loc;
				parser.state.module.addDependency(dep);
				return dep;
			});
			if (dependencies.length > 0) {
				const dep = new ESMAcceptDependency(
					path.range(node),
					dependencies,
					hasCallback,
					hasCallback && suspends(path, node)
				);
				dep.loc = loc;
				// Its template reads which imports were emitted, so it runs after
				// them, whatever order sorting the dependencies left them in.
				parser.state.module.addPresentationalDependency(dep);
			}
		};
		let hotAcceptChecked = false;
		/**
		 * Taps the accept hooks of `HotModuleReplacementPlugin` for a parser it
		 * handles, so a build without HMR never loads the plugin.
		 * @returns {void}
		 */
		const tapHotAccept = () => {
			const { hotAcceptCallbackByPath, hotAcceptWithoutCallbackByPath } =
				getHotModuleReplacementPlugin().getParserHooks(parser);
			hotAcceptCallbackByPath.tap(
				PLUGIN_NAME,
				(path, node, requests, attributes) => {
					addAcceptDependencies(path, node, requests, true, attributes);
				}
			);
			hotAcceptWithoutCallbackByPath.tap(
				PLUGIN_NAME,
				(path, node, requests, attributes) => {
					addAcceptDependencies(path, node, requests, false, attributes);
				}
			);
		};

		// every `if` and conditional reaches this tap, so it reads ids
		parser.hooks.collectGuards.tap(
			{ name: PLUGIN_NAME, path: true },
			(path, test) => {
				if (parser.scope.isAsmJs) return;

				const hasSpecifier = findImportSpecifier(parser, path, test);
				const depStart = hasSpecifier
					? /** @type {Module} */ (parser.state.module).dependencies.length
					: undefined;

				if (depStart === undefined) return;

				/** @type {GuardFrame} */
				const consequent = {
					path,
					node: test,
					depStart,
					condition: true
				};
				/** @type {GuardFrame} */
				const alternate = { path, node: test, depStart, condition: false };

				return { consequent, alternate };
			}
		);
	}
}

ESMImportDependencyParserPlugin.harmonySpecifierTag = harmonySpecifierTag;

module.exports = ESMImportDependencyParserPlugin;
