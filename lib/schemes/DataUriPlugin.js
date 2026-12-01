/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { ASSET_MODULE_TYPE_SOURCE } = require("../module/ModuleTypeConstants");
const NormalModule = require("../module/NormalModule");
const { URIRegEx, decodeDataURI } = require("../util/dataURL");

/** @import Compiler from "../Compiler.js" */

const PLUGIN_NAME = "DataUriPlugin";

// Scripts, stylesheets and source assets read the payload as text.
const TEXT_MODULE_TYPE_REGEXP = /^(?:javascript\/|css(?:\/|$))/;

class DataUriPlugin {
	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.compilation.tap(
			PLUGIN_NAME,
			(compilation, { normalModuleFactory }) => {
				normalModuleFactory.hooks.resolveForScheme
					.for("data")
					.tap(PLUGIN_NAME, (resourceData, resolveData) => {
						const match = URIRegEx.exec(resourceData.resource);
						if (match) {
							resourceData.data.mimetype = match[1] || "";
							resourceData.data.parameters = match[2] || "";
							resourceData.data.encoding = /** @type {"base64" | false} */ (
								match[3] || false
							);
							resourceData.data.encodedContent = match[4] || "";
						}
						// Inherit the issuer's resolution context, so a dependency found
						// inside the data URI's body resolves against where the URI was
						// referenced, not the synthetic `data:...` path.
						if (
							resourceData.context === undefined &&
							resolveData.context !== undefined
						) {
							resourceData.context = resolveData.context;
						}
					});

				NormalModule.getCompilationHooks(compilation)
					.readResourceForScheme.for("data")
					.tap(PLUGIN_NAME, (resource, module) =>
						// A source map read for a module comes without one.
						decodeDataURI(
							resource,
							module !== undefined &&
								(TEXT_MODULE_TYPE_REGEXP.test(module.type) ||
									module.type === ASSET_MODULE_TYPE_SOURCE)
						)
					);
			}
		);
	}
}

module.exports = DataUriPlugin;
