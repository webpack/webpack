"use strict";

module.exports = [
	/Conflicting CSS module export "scopeRootName": already declared as class at line 97:9, redeclared as @value/,
	[
		/'@value' 'richAnimName' resolves to 'rich anim', which is not a single identifier/,
		{ code: /^WARN_WEBPACK_CSS_VALUE$/ }
	],
	[
		/'@value' 'importedRichName' resolves to 'imported rich', which is not a single identifier/,
		{ code: /^WARN_WEBPACK_CSS_VALUE$/ }
	]
];
