"use strict";

// A failed module build is not cached, so each run writes it again.
module.exports = (options) => {
	const [first] = options;
	if (first.cache && first.cache.type === "filesystem") {
		return [
			/Pack got invalid because of write to/,
			/Pack got invalid because of write to/,
			/Pack got invalid because of write to/,
			/Pack got invalid because of write to/
		];
	}

	return [];
};
