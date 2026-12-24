"use strict";

const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration, Dependency, Module } from "webpack" */

const changedRequest = "./a|true\ncontext|module./b";

/**
 * Combines two imports on the retained module to collide with its old key.
 * @param {Module} module a module reported as still valid
 * @returns {void}
 */
const combineImports = (module) => {
	if (
		currentWatchStep.step !== "1" ||
		module.resource !== path.resolve(__dirname, "0/index.js")
	) {
		return;
	}
	const imports = module.dependencies.filter(
		(dependency) => dependency.type === "harmony side effect evaluation"
	);
	if (imports.length !== 3) return;
	const first = /** @type {Dependency & { request: string }} */ (imports[0]);
	const second = /** @type {Dependency & { request: string }} */ (imports[1]);
	if (first.request !== "./a" || second.request !== "./b") return;
	first.request = changedRequest;
	module.dependencies.splice(module.dependencies.indexOf(second), 1);
};

/** @type {Configuration} */
module.exports = {
	mode: "development",
	optimization: { concatenateModules: false },
	resolve: {
		alias: {
			[`${changedRequest}$`]: path.resolve(__dirname, "0/combined.js")
		}
	},
	plugins: [
		(compiler) => {
			compiler.hooks.compilation.tap("DelimiterCollision", (compilation) => {
				compilation.hooks.succeedModule.tap(
					"DelimiterCollision",
					combineImports
				);
				compilation.hooks.stillValidModule.tap(
					"DelimiterCollision",
					combineImports
				);
			});
		}
	]
};
