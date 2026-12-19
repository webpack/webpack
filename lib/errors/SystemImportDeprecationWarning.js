/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/** @import { DependencyLocation } from "../graph/Dependency.js" */

class SystemImportDeprecationWarning extends WebpackError {
	/**
	 * Creates an instance of SystemImportDeprecationWarning.
	 * @param {DependencyLocation} loc location
	 */
	constructor(loc) {
		super(
			"System.import() is deprecated and will be removed soon. Use import() instead.\n" +
				"For more info visit https://webpack.js.org/guides/code-splitting/"
		);

		/** @type {string} */
		this.name = "SystemImportDeprecationWarning";
		this.code = "WARN_WEBPACK_SYSTEM_IMPORT_DEPRECATION";

		/** @type {DependencyLocation} */
		this.loc = loc;
	}
}

makeSerializable(
	SystemImportDeprecationWarning,
	[
		"webpack/lib/errors/SystemImportDeprecationWarning",
		// TODO in the next major release: remove, they restore pre-move cache packs
		"webpack/lib/dependencies/system/SystemPlugin",
		"webpack/lib/dependencies/SystemPlugin"
	],
	"SystemImportDeprecationWarning"
);

module.exports = SystemImportDeprecationWarning;
