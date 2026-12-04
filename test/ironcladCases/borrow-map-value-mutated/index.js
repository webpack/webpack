"use strict";

// What `get` hands back is still borrowed, so writing to it counts.

/**
 * @borrow modules
 * @param {Map<string, { built: boolean }>} modules lent for the call
 */
const markBuilt = (modules) => {
	/** @type {{ built: boolean }} */ (modules.get("entry")).built = true;
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		markBuilt(new Map([["entry", { built: false }]]));
	}
};
