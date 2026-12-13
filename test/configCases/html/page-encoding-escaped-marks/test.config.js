"use strict";

const exposeMinimizeFlag = require("../_helpers/exposeMinimizeFlag");

module.exports = {
	moduleScope: exposeMinimizeFlag,
	findBundle(i) {
		return [i ? "min/test.js" : "test.js"];
	}
};
