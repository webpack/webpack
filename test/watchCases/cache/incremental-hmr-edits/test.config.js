"use strict";

// every step edits one module, so each update comes from a reused graph
module.exports = require("../../../helpers/hmrWatchTestConfig")({
	1: true,
	2: true,
	3: true,
	4: true,
	5: true,
	6: true
});
