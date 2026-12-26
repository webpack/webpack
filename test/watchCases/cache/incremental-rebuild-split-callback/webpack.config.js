"use strict";

/** @import { Configuration, Module } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	optimization: {
		splitChunks: {
			cacheGroups: {
				marked: {
					// an edit of the same length moves `m.js` out of this group
					/**
					 * @param {Module} module a module
					 * @returns {boolean} true, when its code asks to be split
					 */
					test: (module) => {
						const source = module.originalSource();
						return source !== null && `${source.source()}`.includes("SPLIT_ME");
					},
					name: "marked",
					chunks: "async",
					enforce: true
				}
			}
		}
	}
};
