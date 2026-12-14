"use strict";

/**
 * @returns {boolean} whether the runtime can execute logical assignment operators
 */
module.exports = function filter() {
	return Number(process.versions.node.split(".", 1)[0]) >= 15;
};
