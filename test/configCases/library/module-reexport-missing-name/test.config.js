"use strict";

module.exports = {
	findBundle(_index, options) {
		return `./${Object.keys(options.entry)[0]}.mjs`;
	}
};
