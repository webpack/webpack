"use strict";

module.exports = [
	[
		/export 'namespace'\.'missing' \(imported as 'namespace'\) was not found in '\.\/lib\.js' \(possible exports: __esModule, port\)/
	],
	[
		/export 'flaggedNamespace'\.'missing' \(imported as 'flaggedNamespace'\) was not found in '\.\/lib\.js' \(possible exports: __esModule, port\)/
	],
	[
		/export 'wrapper'\.'default'\.'missing' \(imported as 'wrapper'\) was not found in '\.\/barrel\.mjs' \(possible exports: __esModule, port\)/
	]
];
