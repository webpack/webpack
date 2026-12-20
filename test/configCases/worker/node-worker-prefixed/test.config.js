"use strict";

module.exports = {
	findBundle(i, options) {
		return options.output.filename;
	},
	moduleScope(scope) {
		scope.URL = URL;
	}
};
