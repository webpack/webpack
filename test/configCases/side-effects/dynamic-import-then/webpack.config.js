"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
module.exports = [false, true].map((specNamespaceObject) => ({
	mode: "production",
	optimization: { minimize: false },
	module: { parser: { javascript: { specNamespaceObject } } },
	experiments: { deferImport: true, topLevelAwait: true }
}));
