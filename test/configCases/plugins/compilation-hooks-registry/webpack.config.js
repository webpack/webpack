"use strict";

const { Compilation, DefinePlugin } = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	plugins: [
		{
			apply(compiler) {
				compiler.hooks.thisCompilation.tap(
					"CompilationHooksRegistryTest",
					(compilation) => {
						const hooks = DefinePlugin.getCompilationHooks(compilation);
						expect(DefinePlugin.getCompilationHooks(compilation)).toBe(hooks);

						// a compilation from another webpack copy fails instanceof but is accepted by class name
						const ForeignCompilation = class Compilation {};
						const foreign = new ForeignCompilation();
						expect(foreign).not.toBeInstanceOf(Compilation);
						expect(() =>
							// @ts-expect-error a `Compilation` of another webpack copy, on purpose
							DefinePlugin.getCompilationHooks(foreign)
						).not.toThrow();

						/** @type {(null | { hooks: Record<string, never> })[]} */
						const notCompilations = [null, { hooks: {} }, Object.create(null)];
						for (const value of notCompilations) {
							// @ts-expect-error no compilation, on purpose
							expect(() => DefinePlugin.getCompilationHooks(value)).toThrow(
								"The 'compilation' argument must be an instance of Compilation"
							);
						}
					}
				);
			}
		}
	]
};
