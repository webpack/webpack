"use strict";

const { testConfigOf } = require("../../../helpers/mergedConfigCases");

module.exports = {
	...testConfigOf(),
	// Node.js 10 on a busy runner builds the parts past the default 30 s.
	compileTimeout: 120000
};
