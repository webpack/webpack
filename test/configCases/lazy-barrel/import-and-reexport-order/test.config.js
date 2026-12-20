"use strict";

module.exports = {
	findBundle(i) {
		return i === 0 ? "format-first.js" : "parse-first.js";
	}
};
