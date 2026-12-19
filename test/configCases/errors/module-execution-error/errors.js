"use strict";

// the loader passes the execution error on, so the build wraps it
module.exports = [
	[
		/^Module build failed \(from \.\/loader\.js\):\nModuleExecutionError: Execution of module code from module graph \(\.\/throws\.js\) failed: thrown while executing/,
		{ code: /^ERR_WEBPACK_MODULE_BUILD$/ }
	]
];
