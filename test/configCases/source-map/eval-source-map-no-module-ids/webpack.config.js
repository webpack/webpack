"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	devtool: "eval-source-map",
	optimization: {
		// with no plugin assigning ids, a module keeps `null` as its id
		moduleIds: false
	}
};
