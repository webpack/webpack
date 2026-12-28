"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
	unminified: true,
	findBundle(i) {
		return i === 0 ? "./remote-container.js" : "./main.mjs";
	},
	moduleScope(scope) {
		scope.fs = fs;
		scope.path = path;
	}
};
