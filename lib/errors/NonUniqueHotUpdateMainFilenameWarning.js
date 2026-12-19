/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/**
 * Warning raised when runtimes with different HMR updates share one `output.hotUpdateMainFilename`.
 */
class NonUniqueHotUpdateMainFilenameWarning extends WebpackError {
	constructor() {
		super(`HotModuleReplacementPlugin
The configured output.hotUpdateMainFilename doesn't lead to unique filenames per runtime and HMR update differs between runtimes.
This might lead to incorrect runtime behavior of the applied update.
To fix this, make sure to include [runtime] in the output.hotUpdateMainFilename option, or use the default config.`);

		/** @type {string} */
		this.name = "NonUniqueHotUpdateMainFilenameWarning";
		this.code = "WARN_WEBPACK_NON_UNIQUE_HOT_UPDATE_MAIN_FILENAME";
	}
}

module.exports = NonUniqueHotUpdateMainFilenameWarning;
