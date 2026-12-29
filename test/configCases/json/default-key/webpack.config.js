"use strict";

/** @type {(concatenateModules: boolean) => import("../../../../").Configuration} */
const config = (concatenateModules) => ({
	mode: "production",
	optimization: { concatenateModules }
});

module.exports = [config(false), config(true)];
