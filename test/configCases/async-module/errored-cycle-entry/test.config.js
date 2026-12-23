"use strict";

module.exports = {
	findBundle(i) {
		return `./${["default", "strict"][i]}/main.js`;
	}
};
