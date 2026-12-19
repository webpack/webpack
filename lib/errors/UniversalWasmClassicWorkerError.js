/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/**
 * Error raised when universal wasm loading would emit `import.meta.url` into a classic web worker.
 */
class UniversalWasmClassicWorkerError extends WebpackError {
	constructor() {
		super(
			"Universal wasm loading reads `import.meta.url`, which a classic web worker can't parse. Use another wasm loading type for that worker."
		);

		/** @type {string} */
		this.name = "UniversalWasmClassicWorkerError";
		this.code = "ERR_WEBPACK_UNIVERSAL_WASM_CLASSIC_WORKER";
	}
}

module.exports = UniversalWasmClassicWorkerError;
