"use strict";

module.exports = [
	[
		/Copying '.*static[\\/]bundle0\.js' to 'bundle0\.js' would replace an asset the compilation emits/,
		{ code: /^ERR_WEBPACK_COPY_REPLACES_ASSET$/ }
	]
];
