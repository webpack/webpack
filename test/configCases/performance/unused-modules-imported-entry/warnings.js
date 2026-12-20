"use strict";

module.exports = [
	[
		/unused modules: 1 module is bundled although nothing uses what they export/,
		// `second.js` is an entry, but `main` bundles it only for an unread import.
		/\n {2}\.\/second\.js \(\d+ bytes\)/
	]
];
