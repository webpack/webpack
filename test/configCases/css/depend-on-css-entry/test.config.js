"use strict";

module.exports = {
	findBundle(i) {
		// `other` builds no JavaScript and holds no runtime: it emits no script.
		return i === 0
			? ["./style.js", "./main.js"]
			: ["./chain-style.js", "./chain-main.js"];
	}
};
