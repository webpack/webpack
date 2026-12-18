/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Ivan Kopeykin @vankop
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/**
 * Error raised when webpack encounters a resource URI scheme that no installed
 * plugin knows how to read.
 */
class UnhandledSchemeError extends WebpackError {
	/**
	 * Creates an error explaining that the current resource scheme is not
	 * supported by the active plugin set.
	 * @param {string} scheme scheme
	 * @param {string} resource resource
	 */
	constructor(scheme, resource) {
		super(
			`Reading from "${resource}" is not handled by plugins (Unhandled scheme).` +
				'\nWebpack supports "data:" and "file:" URIs by default.' +
				`\nYou may need an additional plugin to handle "${scheme}:" URIs.`
		);
		/** @type {string} */
		this.file = resource;
		/** @type {string} */
		this.name = "UnhandledSchemeError";
		this.code = "ERR_WEBPACK_UNHANDLED_SCHEME";
	}
}

makeSerializable(
	UnhandledSchemeError,
	"webpack/lib/errors/UnhandledSchemeError",
	"UnhandledSchemeError"
);

module.exports = UnhandledSchemeError;
