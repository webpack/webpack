"use strict";

module.exports = {
	findBundle(i) {
		return [`./bundle${i}.js`];
	},
	modules: {
		"./external.js": {
			default: { default: "inner", a: "default a" },
			a: "a"
		}
	}
};
