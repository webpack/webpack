"use strict";

const path = require("path");

/** @import { Compiler, Configuration } from "../../../../" */

/**
 * Asserts the minified app keeps nothing of the namespace objects it never reads.
 * @returns {(this: Compiler) => void} plugin
 */
const assertDropped = () =>
	function apply() {
		this.hooks.compilation.tap("testcase", (compilation) => {
			compilation.hooks.afterProcessAssets.tap("testcase", (assets) => {
				const source = /** @type {string} */ (assets["app.mjs"].source());
				expect(source).not.toContain("unused-member");
				expect(source).not.toContain("proto-value");
				expect(source).not.toContain("enum-b");
				expect(source).not.toContain("defineProperties");
			});
		});
	};

/** @type {(env: Env, options: TestOptions) => Configuration[]} */
module.exports = (env, { testPath }) => {
	const lib = path.resolve(
		testPath,
		"../module-pure-namespace-0-create/lib.mjs"
	);
	return [
		{
			target: "node14",
			output: { filename: "bundle.mjs", module: true },
			externalsType: "module",
			// Load the built library natively, as an ES module
			externals: {
				lib: "../module-pure-namespace-0-create/lib.mjs",
				dynamic: "../module-pure-namespace-0-create/dynamic.mjs"
			}
		},
		{
			mode: "production",
			target: "node14",
			entry: "./app.js",
			output: { filename: "app.mjs", module: true },
			resolve: { alias: { "lib-source": lib } },
			optimization: { minimize: true },
			plugins: [assertDropped()]
		}
	];
};
