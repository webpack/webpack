"use strict";

/**
 * @param {string} source an embedded body
 * @param {{ type: string }} info what it is
 * @returns {undefined} no answer for anything but CSS, which it fails on
 */
const failsOnCss = (source, info) => {
	if (info.type === "css") throw new Error("failing CSS minifier");
	return undefined;
};

module.exports = { failsOnCss };
