"use strict";

module.exports = [
	[
		/Unable to parse required version "1\.0\.0-" for "dash-range": Invalid version range "1\.0\.0-"/,
		{ code: /^WARN_WEBPACK_MISSING_REQUIRED_VERSION$/ }
	],
	[
		/Unable to use required version for "mixed-range" from .+consume-invalid-required-version[\\/]package\.json: expected a string, got number/,
		{ code: /^WARN_WEBPACK_MISSING_REQUIRED_VERSION$/ }
	],
	[
		/Unable to use required version for "nested-number-range" from .+nested[\\/]package\.json: expected a string, got number/,
		{ code: /^WARN_WEBPACK_MISSING_REQUIRED_VERSION$/ }
	],
	[
		/Unable to use required version for "number-range" from .+consume-invalid-required-version[\\/]package\.json: expected a string, got number/,
		{ code: /^WARN_WEBPACK_MISSING_REQUIRED_VERSION$/ }
	],
	[
		/Unable to parse required version ">=1\.0\.0\+" for "plus-range": Invalid version range "1\.0\.0\+"/,
		{ code: /^WARN_WEBPACK_MISSING_REQUIRED_VERSION$/ }
	]
];
