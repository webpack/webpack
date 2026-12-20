"use strict";

const Compiler = require("../../../../").Compiler;

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	optimization: {
		minimize: true,
		minimizer: [
			{
				/**
				 * @param {InstanceType<typeof Compiler>} compiler the compiler
				 */
				apply(compiler) {
					expect(compiler).toBeInstanceOf(Compiler);
				}
			},
			/**
			 * @this {InstanceType<typeof Compiler>} the compiler
			 * @param {InstanceType<typeof Compiler>} compiler the compiler
			 */
			function apply(compiler) {
				expect(compiler).toBe(this);
				expect(compiler).toBeInstanceOf(Compiler);
			}
		]
	}
};
