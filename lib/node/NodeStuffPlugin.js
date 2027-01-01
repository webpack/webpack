/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const CachedConstDependency = require("../dependencies/core/CachedConstDependency");
const ConstDependency = require("../dependencies/core/ConstDependency");
const ImportMetaPlugin = require("../dependencies/import-meta/ImportMetaPlugin");
const { relative } = require("../fs/fs");
const {
	evaluateToString,
	isEvaluatingRequest
} = require("../javascript/JavascriptParserHelpers");
const {
	JAVASCRIPT_MODULE_TYPE_AUTO,
	JAVASCRIPT_MODULE_TYPE_DYNAMIC,
	JAVASCRIPT_MODULE_TYPE_ESM
} = require("../module/ModuleTypeConstants");
const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const { escapeUrlRequest, parseResource } = require("../util/identifier");
const memoize = require("../util/memoize");
const ExternalModuleDependency = require("./ExternalModuleDependency");
const ExternalModuleInitFragmentDependency = require("./ExternalModuleInitFragmentDependency");

const getNodeStuffInWebError = memoize(() =>
	require("../errors/NodeStuffInWebError")
);

/**
 * @import {
 * 	JavascriptParserOptions,
 * 	NodeOptions
 * } from "../../declarations/WebpackOptions.js"
 */
/** @import Compiler from "../Compiler.js" */
/** @import NormalModule from "../module/NormalModule.js" */
/** @import JavascriptParser, { Range } from "../javascript/JavascriptParser.js" */
/** @import { InputFileSystem } from "../fs/fs.js" */

const PLUGIN_NAME = "NodeStuffPlugin";
const URL_MODULE_CONSTANT_FUNCTION_NAME = "__webpack_fileURLToPath__";

const { IMPORT_META_DIRNAME, IMPORT_META_FILENAME, isImportMetaFieldEnabled } =
	ImportMetaPlugin;

class NodeStuffPlugin {
	/**
	 * Creates an instance of NodeStuffPlugin.
	 * @param {NodeOptions} options options
	 */
	constructor(options) {
		/** @type {NodeOptions} */
		this.options = options;
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		const { options } = this;

		compiler.hooks.compilation.tap(
			PLUGIN_NAME,
			(compilation, { normalModuleFactory }) => {
				compilation.dependencyTemplates.set(
					ExternalModuleDependency,
					new ExternalModuleDependency.Template()
				);
				compilation.dependencyTemplates.set(
					ExternalModuleInitFragmentDependency,
					new ExternalModuleInitFragmentDependency.Template()
				);

				/**
				 * Processes the provided parser.
				 * @param {JavascriptParser} parser the parser
				 * @param {NodeOptions} nodeOptions options
				 * @returns {void}
				 */
				const globalHandler = (parser, nodeOptions) => {
					/**
					 * Returns const dependency.
					 * @param {Range} range the expression's range
					 * @returns {ConstDependency} const dependency
					 */
					const getGlobalDep = (range) => {
						if (compilation.options.output.environment.globalThis) {
							return new ConstDependency("globalThis", range);
						}

						return new ConstDependency(RuntimeGlobals.global, range, [
							RuntimeGlobals.global
						]);
					};

					const withWarning = nodeOptions.global === "warn";

					parser.hooks.expression
						.for("global")
						.tap({ name: PLUGIN_NAME, path: true }, (path, node) => {
							const dep = getGlobalDep(path.range(node));
							dep.loc = parser.getLocation(node);
							parser.state.module.addPresentationalDependency(dep);

							if (withWarning) {
								parser.state.module.addWarning(
									new (getNodeStuffInWebError())(
										dep.loc,
										"global",
										"The global namespace object is a Node.js feature and isn't available in browsers."
									)
								);
							}
						});

					parser.hooks.rename
						.for("global")
						.tap({ name: PLUGIN_NAME, path: true }, (path, node) => {
							const dep = getGlobalDep(path.range(node));
							dep.loc = parser.getLocation(node);
							parser.state.module.addPresentationalDependency(dep);
							return false;
						});
				};

				const hooks = ImportMetaPlugin.getCompilationHooks(compilation);

				/**
				 * Sets module constant.
				 * @param {JavascriptParser} parser the parser
				 * @param {string} expressionName expression name
				 * @param {(module: NormalModule) => string} fn function
				 * @param {"filename" | "dirname"} property a property
				 * @returns {void}
				 */
				const setModuleConstant = (parser, expressionName, fn, property) => {
					parser.hooks.expression
						.for(expressionName)
						.tap({ name: PLUGIN_NAME, path: true }, (path, node) => {
							const dep = new ConstDependency(
								fn(parser.state.module),
								path.range(node)
							);
							dep.loc = parser.getLocation(node);
							parser.state.module.addPresentationalDependency(dep);
							return true;
						});

					if (
						expressionName === IMPORT_META_FILENAME ||
						expressionName === IMPORT_META_DIRNAME
					) {
						hooks.propertyInDestructuring.tap(
							PLUGIN_NAME,
							(usingProperty, usingParser) => {
								// the hook is per compilation, and each module type has its own parser
								if (usingParser !== parser) return;
								if (usingProperty.id === property) {
									return `${property}: ${fn(parser.state.module)},`;
								}
							}
						);
					}
				};

				/**
				 * Sets cached module constant.
				 * @param {JavascriptParser} parser the parser
				 * @param {string} expressionName expression name
				 * @param {(module: NormalModule) => string} fn function
				 * @param {"filename" | "dirname"} property a property
				 * @param {string=} warning warning
				 * @returns {void}
				 */
				const setCachedModuleConstant = (
					parser,
					expressionName,
					fn,
					property,
					warning
				) => {
					parser.hooks.expression
						.for(expressionName)
						.tap({ name: PLUGIN_NAME, path: true }, (path, node) => {
							const dep = new CachedConstDependency(
								JSON.stringify(fn(parser.state.module)),
								path.range(node),
								`__webpack_${property}__`
							);
							dep.loc = parser.getLocation(node);
							parser.state.module.addPresentationalDependency(dep);

							if (warning) {
								parser.state.module.addWarning(
									new (getNodeStuffInWebError())(
										dep.loc,
										expressionName,
										warning
									)
								);
							}

							return true;
						});

					if (
						expressionName === IMPORT_META_FILENAME ||
						expressionName === IMPORT_META_DIRNAME
					) {
						hooks.propertyInDestructuring.tap(
							PLUGIN_NAME,
							(usingProperty, usingParser) => {
								if (usingParser !== parser) return;
								if (property === usingProperty.id) {
									if (warning) {
										parser.state.module.addWarning(
											new (getNodeStuffInWebError())(
												parser.getLocation(usingProperty),
												expressionName,
												warning
											)
										);
									}

									return `${property}: ${JSON.stringify(
										fn(parser.state.module)
									)},`;
								}
							}
						);
					}
				};

				/**
				 * Updates constant using the provided parser.
				 * @param {JavascriptParser} parser the parser
				 * @param {string} expressionName expression name
				 * @param {string} value value
				 * @param {"filename" | "dirname"} property a property
				 * @param {string=} warning warning
				 * @returns {void}
				 */
				const setConstant = (
					parser,
					expressionName,
					value,
					property,
					warning
				) =>
					setCachedModuleConstant(
						parser,
						expressionName,
						() => value,
						property,
						warning
					);

				/**
				 * Sets url module constant.
				 * @param {JavascriptParser} parser the parser
				 * @param {string} expressionName expression name
				 * @param {"dirname" | "filename"} property property
				 * @param {() => string} value function to get value
				 * @returns {void}
				 */
				const setUrlModuleConstant = (
					parser,
					expressionName,
					property,
					value
				) => {
					parser.hooks.expression
						.for(expressionName)
						.tap({ name: PLUGIN_NAME, path: true }, (path, node) => {
							const range = path.range(node);
							const loc = parser.getLocation(node);
							// We use `CachedConstDependency` because of `eval` devtool, there is no `import.meta` inside `eval()`
							const { importMetaName, environment, module } =
								compilation.options.output;

							// Generate `import.meta.dirname` and `import.meta.filename` when:
							// - they are supported by the environment
							// - it is a universal target, because we can't use `import mod from "node:url"; ` at the top file
							if (
								environment.importMetaDirnameAndFilename ||
								(compiler.platform.web === null &&
									compiler.platform.node === null &&
									module)
							) {
								const dep = new CachedConstDependency(
									`${importMetaName}.${property}`,
									range,
									`__webpack_${property}__`,
									CachedConstDependency.PLACE_CHUNK
								);

								dep.loc = loc;
								parser.state.module.addPresentationalDependency(dep);
								return;
							}

							const dep = new ExternalModuleDependency(
								"url",
								[
									{
										name: "fileURLToPath",
										value: URL_MODULE_CONSTANT_FUNCTION_NAME
									}
								],
								undefined,
								`${URL_MODULE_CONSTANT_FUNCTION_NAME}(${value()})`,
								range,
								`__webpack_${property}__`,
								ExternalModuleDependency.PLACE_CHUNK
							);
							dep.loc = loc;
							parser.state.module.addPresentationalDependency(dep);

							return true;
						});

					if (
						expressionName === IMPORT_META_FILENAME ||
						expressionName === IMPORT_META_DIRNAME
					) {
						hooks.propertyInDestructuring.tap(
							PLUGIN_NAME,
							(usingProperty, usingParser) => {
								if (usingParser !== parser) return;
								if (property === usingProperty.id) {
									const { importMetaName, environment, module } =
										compilation.options.output;

									if (
										environment.importMetaDirnameAndFilename ||
										(compiler.platform.web === null &&
											compiler.platform.node === null &&
											module)
									) {
										const dep = new CachedConstDependency(
											`${importMetaName}.${property}`,
											null,
											`__webpack_${property}__`,
											CachedConstDependency.PLACE_CHUNK
										);
										dep.loc = parser.getLocation(usingProperty);
										parser.state.module.addPresentationalDependency(dep);
										return `${property}: __webpack_${property}__,`;
									}

									const dep = new ExternalModuleDependency(
										"url",
										[
											{
												name: "fileURLToPath",
												value: URL_MODULE_CONSTANT_FUNCTION_NAME
											}
										],
										undefined,
										`${URL_MODULE_CONSTANT_FUNCTION_NAME}(${value()})`,
										null,
										`__webpack_${property}__`,
										ExternalModuleDependency.PLACE_CHUNK
									);

									dep.loc = parser.getLocation(usingProperty);
									parser.state.module.addPresentationalDependency(dep);

									return `${property}: __webpack_${property}__,`;
								}
							}
						);
					}
				};

				/**
				 * Dirname and filename handler.
				 * @param {JavascriptParser} parser the parser
				 * @param {NodeOptions} nodeOptions options
				 * @param {{ dirname: string, filename: string, dirnameEnabled?: boolean, filenameEnabled?: boolean }} identifiers options
				 * @returns {void}
				 */
				const dirnameAndFilenameHandler = (
					parser,
					nodeOptions,
					{ dirname, filename, dirnameEnabled = true, filenameEnabled = true }
				) => {
					// Keep `import.meta.filename` in code.
					if (
						filenameEnabled &&
						nodeOptions.__filename === false &&
						filename === IMPORT_META_FILENAME
					) {
						setModuleConstant(parser, filename, () => filename, "filename");
					}

					if (filenameEnabled && nodeOptions.__filename) {
						switch (nodeOptions.__filename) {
							case "mock":
								setConstant(parser, filename, "/index.js", "filename");
								break;
							case "warn-mock":
								setConstant(
									parser,
									filename,
									"/index.js",
									"filename",
									"__filename is a Node.js feature and isn't available in browsers."
								);
								break;
							case "node-module": {
								const importMetaName =
									compilation.options.output.importMetaName;

								setUrlModuleConstant(
									parser,
									filename,
									"filename",
									() => `${importMetaName}.url`
								);
								break;
							}
							case "eval-only":
								// Keep `import.meta.filename` in the source code for the ES module output, or create a fallback using `import.meta.url` if possible
								if (compilation.options.output.module) {
									const { importMetaName } = compilation.options.output;

									setUrlModuleConstant(
										parser,
										filename,
										"filename",
										() => `${importMetaName}.url`
									);
								}
								// Replace `import.meta.filename` with `__filename` for the non-ES module output
								else if (filename === IMPORT_META_FILENAME) {
									setModuleConstant(
										parser,
										filename,
										() => "__filename",
										"filename"
									);
								}
								break;
							case true:
								setCachedModuleConstant(
									parser,
									filename,
									(module) =>
										relative(
											/** @type {InputFileSystem} */ (compiler.inputFileSystem),
											compiler.context,
											module.resource
										),
									"filename"
								);
								break;
						}

						parser.hooks.evaluateIdentifier
							.for("__filename")
							.tap({ name: PLUGIN_NAME, path: true }, (path, node) => {
								if (!parser.state.module) return;
								const { path: file } = parseResource(
									parser.state.module.resource
								);
								// In a request, a `!` in the path would split loaders.
								return evaluateToString(
									isEvaluatingRequest(parser)
										? escapeUrlRequest(file, "")
										: file
								)(path, node);
							});
					}

					// Keep `import.meta.dirname` in code.
					if (
						dirnameEnabled &&
						nodeOptions.__dirname === false &&
						dirname === IMPORT_META_DIRNAME
					) {
						setModuleConstant(parser, dirname, () => dirname, "dirname");
					}

					if (dirnameEnabled && nodeOptions.__dirname) {
						switch (nodeOptions.__dirname) {
							case "mock":
								setConstant(parser, dirname, "/", "dirname");
								break;
							case "warn-mock":
								setConstant(
									parser,
									dirname,
									"/",
									"dirname",
									"__dirname is a Node.js feature and isn't available in browsers."
								);
								break;
							case "node-module": {
								const importMetaName =
									compilation.options.output.importMetaName;

								setUrlModuleConstant(
									parser,
									dirname,
									"dirname",
									() => `${importMetaName}.url.replace(/\\/(?:[^\\/]*)$/, "")`
								);
								break;
							}
							case "eval-only":
								// Keep `import.meta.dirname` in the source code for the ES module output and replace `__dirname` on `import.meta.dirname`
								if (compilation.options.output.module) {
									const { importMetaName } = compilation.options.output;

									setUrlModuleConstant(
										parser,
										dirname,
										"dirname",
										() => `${importMetaName}.url.replace(/\\/(?:[^\\/]*)$/, "")`
									);
								}
								// Replace `import.meta.dirname` with `__dirname` for the non-ES module output
								else if (dirname === IMPORT_META_DIRNAME) {
									setModuleConstant(
										parser,
										dirname,
										() => "__dirname",
										"dirname"
									);
								}
								break;
							case true:
								setCachedModuleConstant(
									parser,
									dirname,
									(module) =>
										relative(
											/** @type {InputFileSystem} */ (compiler.inputFileSystem),
											compiler.context,
											/** @type {string} */ (module.context)
										),
									"dirname"
								);
								break;
						}

						parser.hooks.evaluateIdentifier
							.for(dirname)
							.tap({ name: PLUGIN_NAME, path: true }, (path, node) => {
								if (!parser.state.module) return;
								const context = /** @type {string} */ (
									parser.state.module.context
								);
								return evaluateToString(
									isEvaluatingRequest(parser)
										? escapeUrlRequest(context, "")
										: context
								)(path, node);
							});
					}
				};

				/**
				 * Handles the hook callback for this code path.
				 * @param {JavascriptParser} parser the parser
				 * @param {JavascriptParserOptions} parserOptions the javascript parser options
				 * @param {boolean} a true when we need to handle `__filename` and `__dirname`, otherwise false
				 * @param {boolean} b true when we need to handle `import.meta.filename` and `import.meta.dirname`, otherwise false
				 */
				const handler = (parser, parserOptions, a, b) => {
					if (b && parserOptions.node === false) {
						if (isImportMetaFieldEnabled(parserOptions.importMeta, "dirname")) {
							setModuleConstant(
								parser,
								IMPORT_META_DIRNAME,
								() => IMPORT_META_DIRNAME,
								"dirname"
							);
						}
						if (
							isImportMetaFieldEnabled(parserOptions.importMeta, "filename")
						) {
							setModuleConstant(
								parser,
								IMPORT_META_FILENAME,
								() => IMPORT_META_FILENAME,
								"filename"
							);
						}
						return;
					}

					let localOptions = options;

					if (parserOptions.node) {
						localOptions = { ...localOptions, ...parserOptions.node };
					}

					if (localOptions.global !== false) {
						globalHandler(parser, localOptions);
					}

					if (a) {
						dirnameAndFilenameHandler(parser, localOptions, {
							dirname: "__dirname",
							filename: "__filename"
						});
					}

					if (
						b &&
						(isImportMetaFieldEnabled(parserOptions.importMeta, "dirname") ||
							isImportMetaFieldEnabled(parserOptions.importMeta, "filename"))
					) {
						dirnameAndFilenameHandler(parser, localOptions, {
							dirname: IMPORT_META_DIRNAME,
							filename: IMPORT_META_FILENAME,
							dirnameEnabled: isImportMetaFieldEnabled(
								parserOptions.importMeta,
								"dirname"
							),
							filenameEnabled: isImportMetaFieldEnabled(
								parserOptions.importMeta,
								"filename"
							)
						});
					}
				};

				normalModuleFactory.hooks.parser
					.for(JAVASCRIPT_MODULE_TYPE_AUTO)
					.tap(PLUGIN_NAME, (parser, parserOptions) => {
						handler(parser, parserOptions, true, true);
					});
				normalModuleFactory.hooks.parser
					.for(JAVASCRIPT_MODULE_TYPE_DYNAMIC)
					.tap(PLUGIN_NAME, (parser, parserOptions) => {
						handler(parser, parserOptions, true, false);
					});
				normalModuleFactory.hooks.parser
					.for(JAVASCRIPT_MODULE_TYPE_ESM)
					.tap(PLUGIN_NAME, (parser, parserOptions) => {
						handler(parser, parserOptions, false, true);
					});
			}
		);
	}
}

module.exports = NodeStuffPlugin;
