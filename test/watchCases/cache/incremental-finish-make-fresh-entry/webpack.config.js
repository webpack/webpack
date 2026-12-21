"use strict";

const fs = require("fs");
const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");
const reusesModuleGraph = require("../../../helpers/reusesModuleGraph");

/** @import { Compilation, Configuration, Module } from "webpack" */

const LINK = /^\/\/ link: (\S+)$/gm;

/** @type {Configuration} */
module.exports = {
	mode: "development",
	output: { filename: "[name].js" },
	optimization: { sideEffects: false, concatenateModules: false },
	plugins: [
		(compiler) => {
			const { EntryPlugin } = compiler.webpack;
			/** @type {WeakMap<Compilation, Set<Module>>} */
			const seen = new WeakMap();
			compiler.hooks.thisCompilation.tap("Links", (compilation) => {
				/** @type {Set<Module>} */
				const modules = new Set();
				seen.set(compilation, modules);
				compilation.hooks.succeedModule.tap("Links", (module) => {
					modules.add(module);
				});
				compilation.hooks.stillValidModule.tap("Links", (module) => {
					modules.add(module);
				});
			});
			compiler.hooks.finishMake.tapAsync("Links", (compilation, callback) => {
				const modules = /** @type {Set<Module>} */ (seen.get(compilation));
				/** @type {Set<string>} */
				const added = new Set();
				const next = () => {
					/** @type {string[]} */
					const links = [];
					for (const module of modules) {
						const resource = module.nameForCondition();
						if (!resource || !fs.existsSync(resource)) continue;
						const source = fs.readFileSync(resource, "utf8");
						LINK.lastIndex = 0;
						/** @type {RegExpExecArray | null} */
						let match;
						while ((match = LINK.exec(source)) !== null) {
							const link = match[1];
							if (!added.has(link)) {
								added.add(link);
								links.push(link);
							}
						}
					}
					if (links.length === 0) return callback();
					let pending = links.length;
					/**
					 * @param {Error | null=} error error adding an entry
					 * @returns {void}
					 */
					const onAdded = (error) => {
						if (error) return callback(error);
						if (--pending === 0) next();
					};
					for (const link of links) {
						const name = path.basename(link, ".js");
						// a new dependency in every build, unlike `EntryPlugin`
						compilation.addEntry(
							compiler.context,
							EntryPlugin.createDependency(link, { name }),
							{ name },
							onAdded
						);
					}
				};
				next();
			});
			compiler.hooks.afterCompile.tap("Links", (compilation) => {
				if (!compiler.watchMode) return;
				expect(compilation.entries.has("page")).toBe(true);
				expect(compilation.entries.has("linked")).toBe(true);
				if (currentWatchStep.step === "1") {
					expect(reusesModuleGraph(compilation)).toBe(true);
				}
			});
		}
	]
};
