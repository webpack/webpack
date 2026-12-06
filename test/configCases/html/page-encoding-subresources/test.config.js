"use strict";

module.exports = {
	findBundle(i) {
		return [i ? "min/test.js" : "test.js"];
	}
};
