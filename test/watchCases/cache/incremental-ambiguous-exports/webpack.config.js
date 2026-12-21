"use strict";

/** @type {import("webpack").Configuration} */
module.exports = {
	mode: "development",
	optimization: { sideEffects: false, concatenateModules: false }
};
