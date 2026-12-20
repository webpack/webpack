"use strict";

module.exports = [
	[
		/^DefinePlugin\nConflicting values for 'VALUE'$/,
		{ code: /^WARN_WEBPACK_CONFLICTING_DEFINE_VALUES$/ }
	]
];
