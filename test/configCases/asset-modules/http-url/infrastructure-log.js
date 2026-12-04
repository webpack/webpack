"use strict";

module.exports = (options) => {
	const configs = Array.isArray(options) ? options : [options];
	// locked-content-changed keeps an outdated lockfile entry, so each cached
	// build refetches resolve.js?changed and stores the fresh result
	if (configs.some((o) => o.cache && o.cache.type === "filesystem")) {
		return [
			/Pack got invalid because of write to: webpack\.HttpUriPlugin\|http:\/\/localhost:9990\/resol/
		];
	}

	return [];
};
