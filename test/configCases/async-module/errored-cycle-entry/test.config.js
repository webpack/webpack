"use strict";

module.exports = {
	findBundle(i) {
		return `./${["default", "strict", "no-cycle"][i]}/main.js`;
	}
};
