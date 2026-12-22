"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	module: {
		rules: [
			{ test: /[\\/]barrel[\\/]/, sideEffects: false },
			{
				test: /[\\/]barrel[\\/]index\.js$/,
				use: require.resolve("./extra-loader")
			}
		]
	},
	optimization: { concatenateModules: false },
	plugins: [
		(compiler) => {
			const { EntryPlugin } = compiler.webpack;
			// from step 6 on, a plugin includes a module that requests `c` late
			compiler.hooks.finishMake.tapAsync(
				"LateInclude",
				(compilation, callback) => {
					if (Number(currentWatchStep.step) < 6) return callback();
					compilation.addInclude(
						compiler.context,
						EntryPlugin.createDependency("./late.js", { name: "main" }),
						{ name: "main" },
						(error) => callback(error)
					);
				}
			);
		}
	]
};
