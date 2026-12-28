"use strict";

module.exports = {
	/**
	 * @param {{ VALUE_REPORTED?: boolean }} scope test scope
	 * @param {{ plugins: { reported: boolean }[] }} options compiler options
	 * @returns {void}
	 */
	moduleScope(scope, options) {
		scope.VALUE_REPORTED = options.plugins[0].reported;
	}
};
