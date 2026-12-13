"use strict";

const exposeMinimizeFlag = require("../_helpers/exposeMinimizeFlag");

module.exports = {
	moduleScope: exposeMinimizeFlag,
	findBundle() {
		return ["./main.mjs"];
	}
};
