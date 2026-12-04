"use strict";

const { DefinePlugin } = require("../../../../");
const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Compiler, Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	cache: {
		type: "memory",
		cacheUnaffected: false
	},
	plugins: [
		(compiler) => {
			const base = {
				DEFINE: "{}",
				RUN: DefinePlugin.runtimeValue(
					() => Number(currentWatchStep.step || 0),
					[]
				)
			};
			const defines = [
				{
					...base,
					"DEFINE.A": 0,
					"DEFINE.B": 2
				},
				{
					// change
					...base,
					"DEFINE.A": 1,
					"DEFINE.B": 2
				},
				{
					// add
					...base,
					"DEFINE.A": 1,
					"DEFINE.B": 2,
					"DEFINE.C": 3
				},
				{
					// remove
					...base,
					"DEFINE.A": 1,
					"DEFINE.C": 3
				}
			];
			compiler.hooks.compilation.tap("webpack.config", (...args) => {
				const plugin = new DefinePlugin(
					defines[Number(currentWatchStep.step || 0)]
				);
				/** @type {Compiler["hooks"]["compilation"]["tap"]} */
				const tap = (name, fn) => {
					fn(...args);
				};
				// a compiler whose `compilation` hook runs the tap with this compilation
				plugin.apply(
					/** @type {Compiler} */
					({
						hooks: {
							compilation: {
								tap
							}
						}
					})
				);
			});
		}
	]
};
