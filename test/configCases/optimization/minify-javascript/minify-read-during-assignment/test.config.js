"use strict";

module.exports = {
	moduleScope(scope) {
		const seen = [];
		scope.console = {
			log(value) {
				seen.push(value);
			},
			read() {
				return seen;
			}
		};
	}
};
