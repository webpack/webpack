"use strict";

module.exports = {
	findBundle(index, options) {
		return [`./${options.name}/test.js`];
	}
};
