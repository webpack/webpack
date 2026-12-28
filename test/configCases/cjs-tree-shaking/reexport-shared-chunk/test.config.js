"use strict";

module.exports = {
	findBundle(i) {
		return [`reader.${i}.js`, `other.${i}.js`];
	}
};
