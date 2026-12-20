"use strict";

module.exports = [
	[
		/folder\/sub-dependency\.js\?no-cache has a lockfile entry and is no-cache now/,
		/upgrading is not enabled/
	],
	[
		/folder\/sub-dependency\.js\?no-store has a lockfile entry and is no-cache now/,
		/upgrading is not enabled/
	],
	[
		/folder\/sub-dependency\.js\?no-cache has a lockfile entry and is no-cache now, but lockfile is frozen/
	],
	[
		/folder\/sub-dependency\.js\?no-store has a lockfile entry and is no-cache now, but lockfile is frozen/
	]
];
