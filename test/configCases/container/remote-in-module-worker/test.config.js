"use strict";

module.exports = {
	unminified: true,
	findBundle(i) {
		return i === 0 ? "./remote-container.mjs" : "./main.mjs";
	}
};
