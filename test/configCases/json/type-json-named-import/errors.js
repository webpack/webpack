"use strict";

// a runtime rejects them in a `.js` file as in a `.mjs` one
module.exports = [
	[
		/Can't import the named export 'a' \(imported as 'a'\).*only default export/
	],
	[
		/Can't import the named export 'a' \(reexported as 'b'\).*only default export/
	]
];
