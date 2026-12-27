"use strict";

module.exports = {
	findBundle(_index, options) {
		return `./${options.name}/${options.name}.mjs`;
	},
	moduleScope(scope) {
		scope.URL = URL;
	}
};
