"use strict";

const exposeMinimizeFlag = require("../_helpers/exposeMinimizeFlag");

module.exports = {
	moduleScope: exposeMinimizeFlag,
	/** @returns {string[]} the emitted test bundle */
	findBundle() {
		return ["./test.js"];
	}
};
