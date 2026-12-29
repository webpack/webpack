"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration, Dependency, sources } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	cache: { type: "memory" },
	plugins: [
		(compiler) => {
			const { webpack } = compiler;
			const { DependencyTemplate } = webpack.template;
			// its hash and code read the watch step, which no module input holds
			class StepDependency extends webpack.Dependency {
				/**
				 * @param {Parameters<Dependency["updateHash"]>[0]} hash hash
				 * @returns {void}
				 */
				updateHash(hash) {
					hash.update(String(currentWatchStep.step));
				}
			}
			class StepDependencyTemplate extends DependencyTemplate {
				/**
				 * @param {Dependency} dependency dependency
				 * @param {sources.ReplaceSource} source source
				 * @returns {void}
				 */
				apply(dependency, source) {
					source.insert(
						0,
						`var __step = ${JSON.stringify(currentWatchStep.step)};\n`
					);
				}
			}
			compiler.hooks.compilation.tap(
				"StepDependencyPlugin",
				(compilation, { normalModuleFactory }) => {
					compilation.dependencyTemplates.set(
						StepDependency,
						new StepDependencyTemplate()
					);
					normalModuleFactory.hooks.parser
						.for("javascript/auto")
						.tap("StepDependencyPlugin", (parser) => {
							parser.hooks.program.tap("StepDependencyPlugin", () => {
								const { module } = parser.state;
								if (!/stable\.js$/.test(module.resource)) return;
								module.addPresentationalDependency(new StepDependency());
							});
						});
				}
			);
		}
	]
};
