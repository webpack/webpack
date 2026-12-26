"use strict";

module.exports = [
	// Only naming the ambiguous export fails, as in Node.js.
	[
		/export 'x' \(reexported as 'x'\) was not found in '\.\/amb\.js' \(conflicting star exports from '[^']+', '[^']+'\)/
	],
	[
		/export 'nested'\.'x' \(imported as 'outer'\) was not found in '\.\/amb-outer\.js' \(conflicting star exports from '[^']+', '[^']+'\)/
	],
	[/is part of a circular reexport chain/],
	[/is part of a circular reexport chain/]
];
