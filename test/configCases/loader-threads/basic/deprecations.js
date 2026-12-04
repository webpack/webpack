"use strict";

// The loader's `getPath("[hash:...]")` and `getPath("[moduleid]")` run on the
// real compilation through the thread's proxy. The cache variant's checked run
// restores the module, so its loader does not run there.
module.exports = (options) =>
	options.cache && options.cache.type === "filesystem"
		? []
		: [
				{
					code: /DEP_WEBPACK_TEMPLATE_PATH_PLUGIN_REPLACE_PATH_VARIABLES_HASH/
				},
				{
					code: /DEP_WEBPACK_TEMPLATE_PATH_PLUGIN_REPLACE_PATH_VARIABLES_MODULE_ID/
				}
			];
