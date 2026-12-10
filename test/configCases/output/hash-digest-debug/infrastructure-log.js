"use strict";

module.exports = (options) =>
	options[2].cache && options[2].cache.type === "filesystem"
		? [
				/^Pack got invalid because of write to: RealContentHashPlugin\|analyse\|debug2\./
			]
		: [];
