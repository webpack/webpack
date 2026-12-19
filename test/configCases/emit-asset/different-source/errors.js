"use strict";

module.exports = [
	[
		/Conflict/,
		/Multiple assets emit different content to the same filename/,
		/same-name\.txt/,
		{ code: /^ERR_WEBPACK_CONFLICTING_ASSETS$/ }
	]
];
