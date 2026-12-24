/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const ModuleFilenameHelpers = require("../devtool/ModuleFilenameHelpers");
const NormalModule = require("../module/NormalModule");

/** @import Compiler from "../Compiler.js" */
/** @import { MatchObject } from "../devtool/ModuleFilenameHelpers.js" */

/**
 * @inline
 * @absolutePath true
 * @typedef {string} AbsolutePath
 */

/**
 * A configuration object that can be used to configure older loaders.
 * @additionalProperties
 * @inline
 * @typedef {object} LoaderOptionsPluginLoaderOptions
 * @property {AbsolutePath=} context The context that can be used to configure older loaders.
 */

// types-coverage-ignore any: the options are those of whichever loaders the user runs
/**
 * @additionalProperties
 * @schema plugins/LoaderOptionsPlugin
 * @typedef {object} LoaderOptionsPluginOptions
 * @property {boolean=} debug Whether loaders should be in debug mode or not. debug will be removed as of webpack 3.
 * @property {boolean=} minimize Where loaders can be switched to minimize mode.
 * @property {LoaderOptionsPluginLoaderOptions & Record<string, EXPECTED_ANY>=} options
 */

// types-coverage-ignore any: any key is copied onto the loader context
/**
 * What the plugin is given: its options, which modules it applies to, and
 * any other key, copied onto the loader context of each module it applies to.
 * @typedef {LoaderOptionsPluginOptions & MatchObject & Record<string, EXPECTED_ANY>} LoaderOptionsPluginArgument
 */

const PLUGIN_NAME = "LoaderOptionsPlugin";

class LoaderOptionsPlugin {
	/**
	 * Creates an instance of LoaderOptionsPlugin.
	 * @param {LoaderOptionsPluginArgument} options options object
	 */
	constructor(options = {}) {
		// If no options are set then generate empty options object
		if (typeof options !== "object") options = {};
		if (!options.test) {
			options.test = () => true;
		}
		/** @type {LoaderOptionsPluginArgument} */
		this.options = options;
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.validate.tap(PLUGIN_NAME, () => {
			compiler.validate(
				() => require("../../schemas/plugins/LoaderOptionsPlugin.json"),
				this.options,
				{
					name: "Loader Options Plugin",
					baseDataPath: "options"
				},
				(options) =>
					require("../../schemas/plugins/LoaderOptionsPlugin.check")(options)
			);
		});

		compiler.hooks.compilation.tap(PLUGIN_NAME, (compilation) => {
			NormalModule.getCompilationHooks(compilation).loader.tap(
				PLUGIN_NAME,
				(context, module) => {
					const resource = module.resource;
					if (!resource) return;
					const i = resource.indexOf("?");
					if (
						ModuleFilenameHelpers.matchObject(
							this.options,
							i < 0 ? resource : resource.slice(0, i)
						)
					) {
						for (const key of Object.keys(this.options)) {
							if (key === "include" || key === "exclude" || key === "test") {
								continue;
							}

							Object.assign(context, { [key]: this.options[key] });
						}
					}
				}
			);
		});
	}
}

module.exports = LoaderOptionsPlugin;
