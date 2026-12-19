/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/**
 * Warning raised when `output.module` targets an electron version without ECMAScript modules.
 */
class ElectronModuleOutputWarning extends WebpackError {
	constructor() {
		super(
			"'output.module' is enabled, but the targeted electron version does not support ECMAScript modules (added in electron 28). Electron built-in modules are externalized as 'node-commonjs'."
		);

		/** @type {string} */
		this.name = "ElectronModuleOutputWarning";
		this.code = "WARN_WEBPACK_ELECTRON_MODULE_OUTPUT";
	}
}

module.exports = ElectronModuleOutputWarning;
