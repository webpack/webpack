"use strict";

const { Dependency } = require("../../../../");

/** @import { Compilation, Configuration, WebpackError } from "../../../../" */

/** A dependency type no module factory is registered for. */
class OrphanDependency extends Dependency {}

/**
 * Adds a module tree for the dependency and reports the error's code.
 * @param {Compilation} compilation the compilation
 * @param {Dependency} dependency the dependency to add
 * @returns {Promise<string | undefined>} the code of the error
 */
const addModuleTreeCode = (compilation, dependency) =>
	new Promise((resolve) => {
		compilation.addModuleTree({ context: __dirname, dependency }, (err) => {
			resolve(err ? /** @type {WebpackError} */ (err).code : undefined);
		});
	});

/** @type {Configuration} */
module.exports = {
	plugins: [
		(compiler) => {
			compiler.hooks.thisCompilation.tap(
				"CompilationApiMisuse",
				(compilation) => {
					expect(() => {
						Reflect.get(compilation.moduleTemplates, "asset");
					}).toThrow(
						expect.objectContaining({
							message: "Compilation.moduleTemplates.asset has been removed",
							code: "ERR_WEBPACK_REMOVED_API"
						})
					);
				}
			);
			compiler.hooks.make.tapPromise(
				"CompilationApiMisuse",
				async (compilation) => {
					expect(
						await addModuleTreeCode(
							compilation,
							/** @type {Dependency} */ (Object.create(null))
						)
					).toBe("ERR_WEBPACK_INVALID_DEPENDENCY");
					expect(
						await addModuleTreeCode(compilation, new OrphanDependency())
					).toBe("ERR_WEBPACK_MISSING_DEPENDENCY_FACTORY");
					/** @type {Promise<void>} */
					const childDone = new Promise((resolve) => {
						compilation
							.createChildCompiler("misuse-child", {}, [])
							.runAsChild(() => {
								resolve();
								throw new Error("child callback failed");
							});
					});
					await childDone;
				}
			);
		}
	]
};
