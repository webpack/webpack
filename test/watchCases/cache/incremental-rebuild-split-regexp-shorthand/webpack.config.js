"use strict";

/** @import { Configuration } from "webpack" */

/**
 * A regexp whose `test` reads a module's code, as `testRegExp` calls it.
 * @returns {RegExp} the regexp
 */
const createMarkedRegExp = () => {
	const regExp = /m\.js$/;
	/**
	 * @param {string} resource the module's resource
	 * @returns {boolean} true, when its code asks to be split
	 */
	regExp.test = (resource) =>
		RegExp.prototype.test.call(/m\.js$/, resource) &&
		require("fs").readFileSync(resource, "utf8").includes("SPLIT_ME");
	return regExp;
};

/** @type {Configuration} */
module.exports = {
	mode: "development",
	optimization: {
		splitChunks: {
			// a shorthand group takes no options, so these apply to it from here
			minSize: 0,
			name: "marked",
			cacheGroups: {
				// an edit of the same length moves `m.js` out of this group
				marked: createMarkedRegExp()
			}
		}
	}
};
