"use strict";

const fs = require("fs");
const path = require("path");
const { ModuleFederationPlugin } = require("../../../../").container;

/** @import { Compiler, Configuration } from "../../../../" */

const PLUGIN_NAME = "RequiredVersionPlugin";

/**
 * Reports a consume-shared module whose required version isn't the one the
 * root `package.json` declares in this build.
 */
class RequiredVersionPlugin {
	/**
	 * @param {Compiler} compiler the compiler
	 */
	apply(compiler) {
		compiler.hooks.compilation.tap(PLUGIN_NAME, (compilation) => {
			compilation.hooks.finishModules.tap(PLUGIN_NAME, (modules) => {
				const { dependencies } = JSON.parse(
					fs.readFileSync(
						path.join(compiler.context, "..", "package.json"),
						"utf8"
					)
				);
				for (const module of modules) {
					// "consume-shared-module|<scope>|<key>|<required version>|..."
					const [type, , , declared] = module.identifier().split("|", 4);
					if (type !== "consume-shared-module") continue;
					const expected = dependencies.package;
					if (declared !== expected) {
						compilation.errors.push(
							new Error(`required version ${declared}, expected ${expected}`)
						);
					}
				}
			});
		});
	}
}

/** @type {(env: Env, options: TestOptions) => Configuration} */
module.exports = (env, { srcPath }) => ({
	// src/ has its own package.json: only the shared module reads the root one
	context: path.join(srcPath, "src"),
	plugins: [
		new ModuleFederationPlugin({ shared: { package: { import: false } } }),
		new RequiredVersionPlugin()
	]
});
