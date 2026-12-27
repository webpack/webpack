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
			cacheGroups: {
				marked: {
					// an edit of the same length moves `m.js` out of this group
					test: createMarkedRegExp(),
					name: "marked",
					chunks: "async",
					enforce: true
				}
			}
		}
	}
};
