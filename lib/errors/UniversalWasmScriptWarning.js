/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/**
 * Warning raised when universal wasm loading would emit `import.meta.url` into a plain script.
 */
class UniversalWasmScriptWarning extends WebpackError {
	constructor() {
		super(
			"Universal wasm loading reads `import.meta.url`, which a plain script can't parse. Load the output as an ES module, set `output.importMetaName` to something the script defines, or use another wasm loading type."
		);

		/** @type {string} */
		this.name = "UniversalWasmScriptWarning";
		this.code = "WARN_WEBPACK_UNIVERSAL_WASM_SCRIPT";
	}
}

module.exports = UniversalWasmScriptWarning;
