"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {(concatenateModules: boolean) => Configuration} */
const createConfig = (concatenateModules) => ({
	mode: "production",
	module: { parser: { javascript: { specNamespaceObject: true } } },
	optimization: { concatenateModules }
});

/** @type {Configuration[]} */
module.exports = [createConfig(false), createConfig(true)];
