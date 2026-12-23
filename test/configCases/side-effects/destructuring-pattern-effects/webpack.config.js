"use strict";

/** @type {import("../../../../").Configuration[]} */
module.exports = [true, false].map((concatenateModules) => ({
	mode: "production",
	target: "node",
	optimization: { concatenateModules, minimize: false }
}));
