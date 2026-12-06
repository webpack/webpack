"use strict";

const { reportedFor } = require("../../../../helpers/minimizerCases");

// The engine words what it threw its own way, so only the asset is matched
// there. A cached minify result restores its errors without `file`, so the
// message's head names it.
module.exports = [
	[reportedFor("handler.throws.html"), /renderer throws/],
	reportedFor("embedded-code.html"),
	reportedFor("embedded-code.html")
];
