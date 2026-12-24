"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	// `./t` resolves to the kept `t.mjs` once `t.js` is removed
	resolve: { extensions: [".js", ".mjs"] },
	optimization: { concatenateModules: false },
	experiments: { cacheUnaffected: true },
	plugins: [
		(compiler) => {
			// from then on the factory resolves `./t` on every build
			compiler.hooks.normalModuleFactory.tap("Uncacheable", (factory) => {
				factory.hooks.afterResolve.tap("Uncacheable", (resolveData) => {
					if (
						resolveData.request === "./t" &&
						!fs.existsSync(path.join(resolveData.context, "t.js"))
					) {
						resolveData.cacheable = false;
					}
				});
			});
		}
	]
};
