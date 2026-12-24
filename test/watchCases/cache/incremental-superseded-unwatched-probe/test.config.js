"use strict";

/** @import { Events } from "./webpack.config.js" */

module.exports = {
	/**
	 * @param {{ WATCH_EVENTS?: Events }} scope test scope
	 * @param {{ plugins: { events: Events }[] }} options compiler options
	 * @returns {void}
	 */
	moduleScope(scope, options) {
		scope.WATCH_EVENTS = options.plugins[0].events;
	}
};
