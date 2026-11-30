"use strict";

module.exports = {
	findBundle(i) {
		return i === 0 ? ["runtime.js", "main.js"] : ["depend-on-main.js"];
	}
};
