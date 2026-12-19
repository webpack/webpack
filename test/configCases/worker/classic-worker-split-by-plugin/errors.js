"use strict";

module.exports = [
	[
		/A plugin split the worker "\.\/worker\.js"; keep it whole/,
		{ code: /^ERR_WEBPACK_CLASSIC_WORKER_SPLIT_CHUNKS$/ }
	]
];
