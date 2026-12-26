"use strict";

module.exports = [
	[/conflicting star exports for the name 'version'/],
	// The ambiguous name resolves to nothing, so reading it fails too.
	[/export 'version' \(imported as 'core'\) was not found in '\.\/core\.js'/]
];
