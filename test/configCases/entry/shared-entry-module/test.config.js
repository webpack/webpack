"use strict";

module.exports = {
	/**
	 * @param {number} i index of the configuration
	 * @param {import("../../../../").Configuration} options the configuration
	 * @returns {string[]} the bundle of the test itself, which runs the other ones
	 */
	findBundle: (i, options) => (options.name === "test" ? ["./bundle.js"] : [])
};
