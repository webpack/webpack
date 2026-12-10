"use strict";

const exposeMinimizeFlag = require("../_helpers/exposeMinimizeFlag");

// `output.filename` puts the test bundle at `js/bundle.js`, not `bundle0.js`.
module.exports = {
	moduleScope: exposeMinimizeFlag,
	findBundle() {
		return ["./js/bundle.js"];
	}
};
