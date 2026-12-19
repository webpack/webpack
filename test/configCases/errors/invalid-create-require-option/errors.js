"use strict";

// the parser is created while the entry is factorized, so the throw is wrapped
module.exports = [
	[
		/^Module not found: InvalidCreateRequireOptionError: Parsing javascript parser option "createRequire" failed, got "createRequire"$/,
		{ code: /^ERR_WEBPACK_MODULE_NOT_FOUND$/ },
		{ details: /^Expected string in format "createRequire from module"/ }
	]
];
