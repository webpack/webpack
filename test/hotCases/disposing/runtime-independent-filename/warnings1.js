module.exports = [
	[
		/The configured output\.hotUpdateMainFilename doesn't lead to unique filenames per runtime/,
		{ code: /^WARN_WEBPACK_NON_UNIQUE_HOT_UPDATE_MAIN_FILENAME$/ }
	]
];
