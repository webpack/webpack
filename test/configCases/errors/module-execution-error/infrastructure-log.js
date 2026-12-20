"use strict";

// a module whose build failed is built again on every run
module.exports = (options) =>
	options.cache && options.cache.type === "filesystem"
		? [/Pack got invalid because of write to/]
		: [];
