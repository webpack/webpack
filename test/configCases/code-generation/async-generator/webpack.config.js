"use strict";

const {
	sources: { RawSource }
} = require("../../../../");

/** @import { Compiler, Built, Configuration, Generator, Module } from "../../../../" */

/**
 * Waits for a timer, so the work after it is truly asynchronous.
 * @returns {Promise<void>} resolves after the timer fires
 */
const nextTimer = () =>
	new Promise((resolve) => {
		setTimeout(resolve, 1);
	});

/** @type {Configuration} */
module.exports = {
	module: {
		rules: [
			{
				test: /(?:resolved|rejected)\.js$/,
				type: "javascript/dynamic"
			},
			{
				test: /concatenated\.js$/,
				type: "javascript/esm"
			}
		]
	},
	optimization: {
		concatenateModules: true,
		// the bundle has to be emitted for the failing modules to be executed
		emitOnErrors: true
	},
	plugins: [
		/**
		 * @param {Compiler} compiler compiler
		 */
		(compiler) => {
			compiler.hooks.normalModuleFactory.tap(
				"AsyncGeneratorTest",
				(factory) => {
					factory.hooks.generator
						.for("javascript/dynamic")
						.tap("AsyncGeneratorTest", (generator) => {
							const generate = generator.generate.bind(generator);
							/** @type {Generator["generate"]} */
							generator.generate = async (module, generateContext) => {
								await nextTimer();
								if (/rejected\.js$/.test(module.resource)) {
									throw new Error("async generate boom");
								}
								return generate(module, generateContext);
							};
						});
					factory.hooks.generator
						.for("javascript/esm")
						.tap("AsyncGeneratorTest", (generator) => {
							const generate = generator.generate.bind(generator);
							/** @type {Generator["generate"]} */
							generator.generate = (module, generateContext) =>
								/concatenated\.js$/.test(module.resource)
									? Promise.reject(new Error("concatenated boom"))
									: generate(module, generateContext);
						});
				}
			);
			compiler.hooks.compilation.tap("AsyncGeneratorTest", (compilation) => {
				compilation.hooks.succeedModule.tap("AsyncGeneratorTest", (module) => {
					if (!/overridden\.js$/.test(module.nameForCondition() || "")) return;
					// a module that succeeded is built
					const built = /** @type {Built<Module>} */ (module);
					const codeGeneration = built.codeGeneration.bind(built);
					/** @type {Module["codeGeneration"]} */
					module.codeGeneration = (context) => {
						const result = codeGeneration(context);
						result.sources.set(
							"javascript",
							new RawSource('module.exports = "replaced by codeGeneration";')
						);
						return result;
					};
				});
			});
		}
	]
};
