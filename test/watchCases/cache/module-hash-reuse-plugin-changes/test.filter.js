"use strict";

// A plugin changes a kept module's hash inputs between steps, which
// cacheUnaffected assumes never happens within one watch session.
module.exports = (config) =>
	!(config.experiments && config.experiments.cacheUnaffected);
