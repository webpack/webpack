/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/** @import { RequestRecord } from "../externals/ExternalModule.js" */

/**
 * Error raised when an object external has no entry for the external type in use.
 */
class MissingExternalConfigurationError extends WebpackError {
	/**
	 * Builds the message from the external type and the object external.
	 * @param {string=} externalType the external type in use
	 * @param {RequestRecord=} request the object external, keyed by external type
	 */
	constructor(externalType, request) {
		// deserialization constructs with no arguments
		const types = Object.keys(request || {})
			.map((key) => JSON.stringify(key))
			.join(", ");
		super(
			`Missing external configuration for type "${
				externalType
			}" in external ${JSON.stringify(request)}. Add a ${JSON.stringify(
				externalType
			)} entry to it or set 'output.externalsType'/'output.library.type' to one of: ${types}`
		);

		/** @type {string} */
		this.name = "MissingExternalConfigurationError";
		this.code = "ERR_WEBPACK_MISSING_EXTERNAL_CONFIGURATION";
	}
}

makeSerializable(
	MissingExternalConfigurationError,
	"webpack/lib/errors/MissingExternalConfigurationError"
);

module.exports = MissingExternalConfigurationError;
