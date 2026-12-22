"use strict";

const fs = require("fs");
const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Compilation, Configuration, Dependency, Module } from "webpack" */

const LINK = /^\/\/ link: (\S+)$/gm;

/** @type {Configuration} */
module.exports = {
	mode: "development",
	output: { filename: "[name].js" },
	optimization: { sideEffects: false, concatenateModules: false },
	plugins: [
		(compiler) => {
			const { EntryPlugin } = compiler.webpack;
			// one dependency per linked page, as entries keep theirs across builds
			/** @type {Map<string, Dependency>} */
			const dependencies = new Map();
			/** @type {WeakMap<Compilation, Set<Module>>} */
			const seen = new WeakMap();
			compiler.hooks.thisCompilation.tap("Links", (compilation) => {
				// a plugin watching the queue sends kept modules through it
				compilation.buildQueue.hooks.added.tap("Links", () => {});
				/** @type {Set<Module>} */
				const modules = new Set();
				seen.set(compilation, modules);
				// as HTML pages, every module a build reports may link a page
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
						let dependency = dependencies.get(link);
						if (dependency === undefined) {
							dependency = EntryPlugin.createDependency(link, { name });
							dependencies.set(link, dependency);
						}
						compilation.addEntry(
							compiler.context,
							dependency,
							{ name },
							onAdded
						);
					}
				};
				next();
			});
			compiler.hooks.afterCompile.tap("Links", (compilation) => {
				if (!compiler.watchMode) return;
				const linked = currentWatchStep.step === "0";
				expect(compilation.entries.has("page")).toBe(linked);
				expect(compilation.entries.has("linked")).toBe(linked);
			});
		}
	]
};
