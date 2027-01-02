"use strict";

// cacheUnaffected takes a kept module's hashes from its memory cache, so
// the copy this case checks never runs there.
module.exports = (config) =>
	!(config.experiments && config.experiments.cacheUnaffected);
