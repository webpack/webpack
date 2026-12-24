"use strict";

// failed builds are retried and the loader is not cacheable, so each build writes
module.exports = (options) =>
	options.cache && options.cache.type === "filesystem"
		? [/Pack got invalid because of write to/]
		: [];
