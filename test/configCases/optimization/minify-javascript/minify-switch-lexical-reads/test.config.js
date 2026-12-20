"use strict";

module.exports = {
	moduleScope(scope) {
		const seen = [];
		scope.console = {
			log(...values) {
				seen.push(...values);
			},
			read() {
				return seen;
			}
		};
	}
};
