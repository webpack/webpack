"use strict";

const { testConfigOf } = require("../../../helpers/mergedConfigCases");

module.exports = {
	...testConfigOf(),
	// A busy macOS runner builds the parts past the default 30 s.
	compileTimeout: 120000
};
