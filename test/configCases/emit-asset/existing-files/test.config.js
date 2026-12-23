"use strict";

/** @import { EmitResult } from "./webpack.config.js" */

module.exports = {
	/**
	 * @param {{ FIRST_BUILD?: EmitResult }} scope test scope
	 * @param {{ plugins: { firstBuild: EmitResult }[] }} options compiler options
	 * @returns {void}
	 */
	moduleScope(scope, options) {
		scope.FIRST_BUILD = options.plugins[0].firstBuild;
	}
};
