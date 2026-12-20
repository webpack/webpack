/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const CompatibilityPlugin = require("../../javascript/CompatibilityPlugin");
const { getImportAttributes } = require("../../javascript/JavascriptParser");
const {
	receiverFreeLocals
} = require("../../javascript/JavascriptParserHelpers");
const { Field, Flag, NodeType } = require("../../javascript/syntax").parser;
const { CONST_BINDING_TAG } = require("../../optimize/ConstExportsPlugin");
const { toInlinedValue } = require("../../optimize/InlineExports");
const { getInnerGraphUtils } = require("../../optimize/InnerGraph");
const memoize = require("../../util/memoize");
const ConstDependency = require("../core/ConstDependency");
const {
	ImportPhaseUtils,
	createGetImportPhase
} = require("../core/ImportPhase");
const ESMExportExpressionDependency = require("./ESMExportExpressionDependency");
const ESMExportHeaderDependency = require("./ESMExportHeaderDependency");
const ESMExportImportedSideEffectDependency = require("./ESMExportImportedSideEffectDependency");
const ESMExportImportedSpecifierDependency = require("./ESMExportImportedSpecifierDependency");
const ESMExportSpecifierDependency = require("./ESMExportSpecifierDependency");
const { ExportPresenceModes } = require("./ESMImportDependency");
const { harmonySpecifierTag } = require("./ESMImportDependencyParserPlugin");

const getAttributesHelper = memoize(() =>
	require("../helpers/importAttributes")
);

/**
 * @import {
 * 	JavascriptParserOptions
 * } from "../../../declarations/WebpackOptions.js"
 */
/** @import JavascriptParser, { JavascriptNodeReader, Range } from "../../javascript/JavascriptParser.js" */
/** @import { BuildInfo } from "../../module/Module.js" */
/** @import { ESMSettings } from "./ESMImportDependencyParserPlugin.js" */
/** @import { InlinedValue } from "../../optimize/InlineExports.js" */

const { ESMStarExportsList } = ESMExportImportedSpecifierDependency;

const PLUGIN_NAME = "ESMExportDependencyParserPlugin";

module.exports = class ESMExportDependencyParserPlugin {
	/**
	 * Creates an instance of ESMExportDependencyParserPlugin.
	 * @param {JavascriptParserOptions} options options
	 */
	constructor(options) {
		/** @type {JavascriptParserOptions} */
		this.options = options;
		this.exportPresenceMode = ExportPresenceModes.resolveFromOptions(
			options.reexportExportsPresence,
			options
		);
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {JavascriptParser} parser the parser
	 * @returns {void}
	 */
	apply(parser) {
		const { exportPresenceMode } = this;
		const getImportPhase = createGetImportPhase(
			this.options.deferImport,
			false
		);

		/**
		 * Erases a whole export statement, keeping the semicolon ASI inserted before it.
		 * @param {Range} range the statement's range
		 * @returns {void}
		 */
		const eraseRange = (range) => {
			const dep = new ConstDependency(
				parser.isAsiPosition(range[0]) ? ";" : "",
				range
			);
			dep.setLocWithIndex(parser.getLocation({ range }), -1);
			parser.state.module.addPresentationalDependency(dep);
			parser.unsetAsiPosition(range[1]);
		};

		// every export reaches these taps, so they read ids
		parser.hooks.export.tap(
			{ name: PLUGIN_NAME, path: true },
			(path, statement) => {
				const declaration = path.field(0, Field.declaration, statement);
				if (declaration === 0) {
					eraseRange(path.range(statement));
					return true;
				}
				const dep = new ESMExportHeaderDependency(
					path.range(declaration),
					path.range(statement)
				);
				dep.setLocWithIndex(parser.getLocation(statement), -1);
				parser.state.module.addPresentationalDependency(dep);
				return true;
			}
		);
		// every re-export reaches these taps, so they read ids
		parser.hooks.exportImport.tap(
			{ name: PLUGIN_NAME, path: true },
			(path, statement, source) => {
				parser.state.lastESMImportOrder =
					(parser.state.lastESMImportOrder || 0) + 1;
				const range = path.range(statement);
				eraseRange(range);

				const phase = getImportPhase(parser, statement, undefined, path);
				if (phase && ImportPhaseUtils.isDefer(phase)) {
					const DeferredReexportError = require("../../errors/DeferredReexportError");

					parser.state.current.addError(
						new DeferredReexportError(
							parser.getLocation({ range }) || undefined
						)
					);
				}
				const attributes = getImportAttributes(statement, path);
				const loc = parser.getLocation({ range });
				if (attributes !== undefined) {
					getAttributesHelper().warnUnhandledAttributes(
						parser.state,
						attributes,
						loc
					);
				}
				const sideEffectDep = new ESMExportImportedSideEffectDependency(
					/** @type {string} */ (source),
					parser.state.lastESMImportOrder,
					phase,
					attributes
				);
				sideEffectDep.setLocWithIndex(loc, -1);
				parser.state.current.addDependency(sideEffectDep);
				return true;
			}
		);
		// `export default <namespace binding>` is the same export as `export { ns as
		// default }`, so it becomes the same re-export, read by id as every statement
		// comes here. Stage -10 beats the inner-graph tap, whose guard would outlive it.
		parser.hooks.statement.tap(
			{ name: PLUGIN_NAME, stage: -10, path: true },
			(path, statement) => {
				if (path.type(statement) !== NodeType.ExportDefaultDeclaration) return;
				const declaration = path.field(0, Field.declaration, statement);
				if (path.type(declaration) !== NodeType.Identifier) return;
				const name = path.name(declaration);
				/** @type {ESMSettings | undefined} */
				const settings = parser.getTagData(name, harmonySpecifierTag);
				if (!settings || settings.ids.length !== 0) return;
				settings.used = true;
				if (ImportPhaseUtils.isDefer(settings.phase)) return;
				const esmNamedExports = (parser.state.esmNamedExports =
					parser.state.esmNamedExports || new Set());
				esmNamedExports.add("default");
				getInnerGraphUtils(parser.state.compilation).addVariableUsage(
					parser,
					name,
					"default"
				);
				const dep = new ESMExportImportedSpecifierDependency(
					settings.source,
					settings.sourceOrder,
					settings.ids,
					"default",
					esmNamedExports,
					null,
					exportPresenceMode,
					null,
					settings.phase,
					settings.attributes
				);

				dep.setLocWithIndex(parser.getLocation(statement), -1);
				parser.state.current.addDependency(dep);

				eraseRange(path.range(statement));
				return true;
			}
		);
		parser.hooks.exportExpression.tap(
			{ name: PLUGIN_NAME, path: true },
			(path, statement, node) => {
				const type = path.type(node);
				const isFunctionDeclaration = type === NodeType.FunctionDeclaration;
				const isDeclaration =
					isFunctionDeclaration || type === NodeType.ClassDeclaration;
				const exprRange = path.range(node);
				const statementRange = path.range(statement);
				const comments = parser.getComments([statementRange[0], exprRange[0]]);
				const constValue = isDeclaration
					? undefined
					: toInlinedValue(parser.evaluateExpression(node));
				const nameNode = isDeclaration ? path.field(0, Field.id, node) : 0;
				/** @type {string | { range: Range, prefix: string, suffix: string } | undefined} */
				let declarationId;
				if (nameNode !== 0) {
					declarationId = path.name(nameNode);
				} else if (isFunctionDeclaration) {
					const hasParams = path.fieldCount(Field.params, node) > 0;
					declarationId = {
						range: [
							exprRange[0],
							path.start(
								path.field(0, hasParams ? Field.params : Field.body, node)
							)
						],
						prefix: `${path.flag(Flag.async, node) ? "async " : ""}function${
							path.flag(Flag.generator, node) ? "*" : ""
						} `,
						suffix: `(${hasParams ? "" : ") "}`
					};
				}
				const dep = new ESMExportExpressionDependency(
					exprRange,
					statementRange,
					comments
						.map((c) => {
							switch (c.type) {
								case "Block":
									return `/*${c.value}*/`;
								case "Line":
									return `//${c.value}\n`;
							}
							return "";
						})
						.join(""),
					declarationId,
					constValue
				);
				const unnamed =
					(type === NodeType.ClassDeclaration ||
						type === NodeType.ClassExpression ||
						type === NodeType.FunctionDeclaration ||
						type === NodeType.FunctionExpression) &&
					path.field(0, Field.id, node) === 0;
				const isAnonymousClass =
					unnamed &&
					(type === NodeType.ClassDeclaration ||
						type === NodeType.ClassExpression);
				dep.isAnonymousDefault =
					this.options.anonymousDefaultExportName !== false &&
					(type === NodeType.ArrowFunctionExpression || unnamed);
				// A class observes its own name from a static initializer, which runs
				// before the name could be patched afterwards, so it is named in place.
				dep.isAnonymousDefaultClass =
					dep.isAnonymousDefault && isAnonymousClass;
				dep.setLocWithIndex(parser.getLocation(statement), -1);
				parser.state.current.addDependency(dep);
				getInnerGraphUtils(parser.state.compilation).addVariableUsage(
					parser,
					nameNode !== 0 ? path.name(nameNode) : "*default*",
					"default"
				);
				// `export default f` exports the local `f`
				if (
					type === NodeType.Identifier &&
					!parser.getTagData(path.name(node), harmonySpecifierTag)
				) {
					noteExportedLocal(path.name(node), "default");
				}
				return true;
			}
		);
		// Each export a local names, kept until the walk has seen every write.
		/** @type {Map<string, string> | undefined} */
		let exportedLocals;
		/** @type {JavascriptNodeReader | undefined} */
		let programPath;
		let programNode = 0;
		/**
		 * Notes an export of a local, receiver-free when bound to a function
		 * ignoring its receiver.
		 * @param {string} id the exported local name
		 * @param {string} name the export's name
		 * @returns {void}
		 */
		const noteExportedLocal = (id, name) => {
			if (exportedLocals === undefined) exportedLocals = new Map();
			exportedLocals.set(name, id);
		};
		parser.hooks.program.tap({ name: PLUGIN_NAME, path: true }, (path, ast) => {
			exportedLocals = undefined;
			programPath = path;
			programNode = ast;
		});
		parser.hooks.finish.tap({ name: PLUGIN_NAME, path: true }, () => {
			const path = programPath;
			const program = programNode;
			const exported = exportedLocals;
			// The parser outlives the module, so its tree is let go here.
			exportedLocals = undefined;
			programPath = undefined;
			programNode = 0;
			if (exported === undefined || path === undefined) return;
			/** @type {Map<string, number>} */
			const locals = new Map();
			for (const id of exported.values()) locals.set(id, 0);
			receiverFreeLocals(path, program, locals);
			/** @type {BuildInfo} */
			const buildInfo = parser.state.module.buildInfo;
			for (const [name, id] of exported) {
				if (locals.get(id) !== 1) continue;
				(buildInfo.receiverFreeExports =
					buildInfo.receiverFreeExports || new Set()).add(name);
			}
		});
		parser.hooks.exportSpecifier.tap(
			{ name: PLUGIN_NAME, path: true },
			(path, statement, id, name, idx) => {
				// A function ignoring its receiver runs alike called through the
				// exports object, once nothing can make the name another.
				if (!parser.getTagData(id, harmonySpecifierTag)) {
					noteExportedLocal(id, name);
				}
				// CompatibilityPlugin may change exports name
				// not handle re-export or import then export situation as current CompatibilityPlugin only
				// rename symbol in declaration module, not change exported symbol
				const variable = parser.getTagData(
					id,
					CompatibilityPlugin.nestedWebpackIdentifierTag
				);
				if (variable && variable.name) {
					// CompatibilityPlugin changes exports to a new name, should updates exports name
					id = variable.name;
				}

				const settings =
					/** @type {ESMSettings} */
					(parser.getTagData(id, harmonySpecifierTag));
				if (settings) settings.used = true;
				const esmNamedExports = (parser.state.esmNamedExports =
					parser.state.esmNamedExports || new Set());
				esmNamedExports.add(name);
				getInnerGraphUtils(parser.state.compilation).addVariableUsage(
					parser,
					id,
					name
				);
				const tagData = settings
					? undefined
					: /** @type {{ value?: InlinedValue } | undefined} */
						(parser.getTagData(id, CONST_BINDING_TAG));
				const dep = settings
					? new ESMExportImportedSpecifierDependency(
							settings.source,
							settings.sourceOrder,
							settings.ids,
							name,
							esmNamedExports,
							null,
							exportPresenceMode,
							null,
							settings.phase,
							settings.attributes
						)
					: new ESMExportSpecifierDependency(
							id,
							name,
							tagData ? tagData.value || null : undefined
						);
				const range = path.range(statement);
				dep.setLocWithIndex(
					parser.getLocation(statement),
					/** @type {number} */ (idx)
				);
				const isAsiSafe = !parser.isAsiPosition(range[0]);
				if (!isAsiSafe) {
					parser.setAsiPosition(range[1]);
				}
				parser.state.current.addDependency(dep);
				return true;
			}
		);
		parser.hooks.exportImportSpecifier.tap(
			{ name: PLUGIN_NAME, path: true },
			(path, statement, source, id, name, idx) => {
				const esmNamedExports = (parser.state.esmNamedExports =
					parser.state.esmNamedExports || new Set());
				/** @type {InstanceType<typeof ESMStarExportsList> | null} */
				let esmStarExports = null;
				if (name !== null) {
					esmNamedExports.add(name);
				} else {
					esmStarExports = parser.state.esmStarExports =
						parser.state.esmStarExports || new ESMStarExportsList();
				}
				const attributes = getImportAttributes(statement, path);
				const dep = new ESMExportImportedSpecifierDependency(
					/** @type {string} */
					(source),
					/** @type {number} */
					(parser.state.lastESMImportOrder),
					id !== null ? [id] : [],
					name,
					esmNamedExports,
					esmStarExports && esmStarExports.dependencies.length,
					exportPresenceMode,
					esmStarExports,
					getImportPhase(parser, statement, undefined, path),
					attributes
				);
				if (esmStarExports) {
					esmStarExports.push(dep);
				}
				const range = path.range(statement);
				dep.setLocWithIndex(
					parser.getLocation({ range }),
					/** @type {number} */ (idx)
				);
				const isAsiSafe = !parser.isAsiPosition(range[0]);
				if (!isAsiSafe) {
					parser.setAsiPosition(range[1]);
				}
				parser.state.current.addDependency(dep);
				return true;
			}
		);
	}
};
