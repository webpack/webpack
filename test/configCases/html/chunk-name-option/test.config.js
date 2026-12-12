"use strict";

const exposeMinimizeFlag = require("../_helpers/exposeMinimizeFlag");

module.exports = {
	moduleScope: exposeMinimizeFlag,
	// The pages are the entries, so the assertions run from an asset emitted
	// beside them.
	findBundle() {
		return ["test.js"];
	}
};
