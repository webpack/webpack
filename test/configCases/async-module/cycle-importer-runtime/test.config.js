"use strict";

module.exports = {
	findBundle(index, options) {
		return [`./${options.name}/first.js`, `./${options.name}/second.js`];
	}
};
