/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

/** @import { DependencyLocation } from "../graph/Dependency.js" */

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

class NodeStuffInWebError extends WebpackError {
	/**
	 * Creates an instance of NodeStuffInWebError.
	 * @param {DependencyLocation} loc loc
	 * @param {string} expression expression
	 * @param {string} description description
	 */
	constructor(loc, expression, description) {
		super(
			`${JSON.stringify(
				expression
			)} has been used, it will be undefined in next major version.
${description}`
		);

		/** @type {string} */
		this.name = "NodeStuffInWebError";
		this.code = "ERR_WEBPACK_NODE_STUFF_IN_WEB";
		/** @type {DependencyLocation} */
		this.loc = loc;
	}
}

makeSerializable(NodeStuffInWebError, [
	"webpack/lib/errors/NodeStuffInWebError",
	// TODO in the next major release: remove, it restores caches written
	// before this moved into lib/errors/
	"webpack/lib/NodeStuffInWebError"
]);

module.exports = NodeStuffInWebError;
