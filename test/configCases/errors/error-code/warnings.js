"use strict";

module.exports = [
	// a plugin's own code survives the persistent cache with the module
	[/a warning with a plugin's code/, { code: /^MY_PLUGIN_CODE$/ }],
	[
		/require\.include\(\) is deprecated/,
		{ code: /^WARN_WEBPACK_REQUIRE_INCLUDE_DEPRECATION$/ }
	]
];
