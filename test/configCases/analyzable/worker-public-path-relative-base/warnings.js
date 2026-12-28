"use strict";

module.exports = [
	[
		/analyzable ESM output: 1 reference keeps the runtime form/,
		// The reason names the base, and why only the runtime can resolve it.
		/an entry sets a baseUri of "sub\/", which is read against the chunk carrying the runtime rather than this one/
	]
];
