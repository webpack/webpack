"use strict";

module.exports = {
	moduleGraphReuse: { 1: true },
	/** @returns {string} bundle containing the DLL entry */
	findBundle() {
		return "./main.js";
	}
};
