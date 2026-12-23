"use strict";

/** @type {import("../../../../").Configuration[]} */
module.exports = [true, false].map((concatenateModules) => ({
	mode: "production",
	target: "node",
	experiments: { deferImport: true },
	optimization: { concatenateModules, minimize: false }
}));
