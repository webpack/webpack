"use strict";

// The case's subject is a module that fails, so every build rebuilds it
module.exports = (options) =>
	options.cache && options.cache.type === "filesystem"
		? [/Pack got invalid because of write to/]
		: [];
