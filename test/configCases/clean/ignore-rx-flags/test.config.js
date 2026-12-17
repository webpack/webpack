"use strict";

module.exports = {
	findBundle(i) {
		return [`bundle-${["g", "y"][i]}.js`];
	}
};
