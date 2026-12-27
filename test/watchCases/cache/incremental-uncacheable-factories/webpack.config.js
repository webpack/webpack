"use strict";

const path = require("path");
const {
	dependencies: { ModuleDependency, NullDependency }
} = require("../../../../");

/** @import { Compiler, Configuration } from "../../../../" */

const PLUGIN_NAME = "TwoFactoriesPlugin";

/**
 * The same request as `require("./target")`, which another factory resolves
 * from `other/`.
 */
class OtherTargetDependency extends ModuleDependency {
	get type() {
		return "other target";
	}

	get category() {
		return "commonjs";
	}
}

/**
 * Resolves `./target` on every build, and adds a dependency with the same
 * category and resource that another factory resolves to another module.
 */
class TwoFactoriesPlugin {
	/**
	 * @param {Compiler} compiler the compiler
	 */
	apply(compiler) {
		compiler.hooks.compilation.tap(
			PLUGIN_NAME,
			(compilation, { normalModuleFactory }) => {
				compilation.dependencyFactories.set(OtherTargetDependency, {
					create(data, callback) {
						normalModuleFactory.create(
							{ ...data, context: path.join(data.context, "other") },
							callback
						);
					}
				});
				compilation.dependencyTemplates.set(
					OtherTargetDependency,
					new NullDependency.Template()
				);
				normalModuleFactory.hooks.module.tap(
					PLUGIN_NAME,
					(module, createData, resolveData) => {
						if (resolveData.request === "./target") {
							resolveData.cacheable = false;
						}
						return module;
					}
				);
				normalModuleFactory.hooks.parser
					.for("javascript/auto")
					.tap(PLUGIN_NAME, (parser) => {
						parser.hooks.program.tap(PLUGIN_NAME, () => {
							const { module } = parser.state;
							if (/index\.js$/.test(module.resource)) {
								module.addDependency(new OtherTargetDependency("./target"));
							}
						});
					});
				compilation.hooks.finishModules.tap(PLUGIN_NAME, (modules) => {
					for (const module of modules) {
						for (const dependency of module.dependencies) {
							if (!(dependency instanceof OtherTargetDependency)) continue;
							const target = compilation.moduleGraph.getModule(dependency);
							const resource = target && target.nameForCondition();
							if (!resource || !/other[\\/]target\.js$/.test(resource)) {
								compilation.errors.push(
									new Error(`the other factory's dependency led to ${resource}`)
								);
							}
						}
					}
				});
			}
		);
	}
}

/** @type {Configuration} */
module.exports = {
	plugins: [new TwoFactoriesPlugin()]
};
