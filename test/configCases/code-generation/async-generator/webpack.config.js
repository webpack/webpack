"use strict";

/** @import { Compiler, Configuration, Generator } from "../../../../" */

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
									? Promise.resolve(generate(module, generateContext))
									: generate(module, generateContext);
						});
				}
			);
		}
	]
};
