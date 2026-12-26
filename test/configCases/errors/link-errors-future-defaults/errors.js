"use strict";

module.exports = [
	// Only naming the ambiguous export fails, as in Node.js.
	[
		/export 'x' \(reexported as 'x'\) was not found in '\.\/amb\.js' \(conflicting star exports from '\.\/amb-1\.js', '\.\/amb-2\.js'\)/
	],
	[
		/export 'nested'\.'x' \(imported as 'outer'\) was not found in '\.\/amb-outer\.js' \(conflicting star exports from '\.\/amb-1\.js', '\.\/amb-2\.js'\)/
	],
	[
		/export 'x' \(imported as 'cyclic'\) was not found in '\.\/amb-cycle\.js' \(conflicting star exports from '\.\/amb-1\.js', '\.\/amb-2\.js'\)/
	],
	[
		/export 'x' \(imported as 'cyclicBack'\) was not found in '\.\/amb-cycle-back\.js' \(conflicting star exports from '\.\/amb-1\.js', '\.\/amb-2\.js' in '\.\/amb-cycle\.js'\)/
	],
	[
		/export 'x' \(imported as 'forwarded'\) was not found in '\.\/amb-forward\.js' \(conflicting star exports from '\.\/amb-1\.js', '\.\/amb-2\.js' in '\.\/amb\.js'\)/
	],
	[/is part of a circular reexport chain/],
	[/is part of a circular reexport chain/]
];
