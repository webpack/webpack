"use strict";

/** @import { Compiler, Configuration } from "../../../../" */

const WRAPPED = "This entry needs to be wrapped in an IIFE because it declares";

/**
 * @param {string | undefined} name the declared name the entry is wrapped for, if any
 * @returns {(this: Compiler) => void} plugin
 */
const expectWrappedFor = (name) =>
	function apply() {
		this.hooks.compilation.tap("Test", (compilation) => {
			compilation.hooks.afterProcessAssets.tap("Test", (assets) => {
				const main = /** @type {string} */ (
					Object.keys(assets).find((file) => /^bundle\d+\.js$/.test(file))
				);
				const source = assets[main].source();
				if (name === undefined) {
					expect(source).not.toContain(WRAPPED);
				} else {
					expect(source).toContain(`${WRAPPED} '${name}' on top-level`);
				}
			});
		});
	};

/** @type {(Configuration & { shadowed?: string })[]} */
const cases = [
	{ entry: "./declared.js", shadowed: "Error" },
	{ entry: "./imported.js", shadowed: "Promise" },
	{ entry: ["./first.js", "./declared.js"], shadowed: undefined },
	{ entry: "./node.js", target: "node", shadowed: "require" },
	{ entry: "./node.js", target: "async-node", shadowed: "require" },
	{ entry: "./header.js", mode: "development", shadowed: "Error" },
	{
		entry: "./global-object.js",
		output: { globalObject: "customGlobal" },
		shadowed: "customGlobal"
	},
	{ entry: "./unused.js", shadowed: undefined },
	{
		entry: "./browser-only.js",
		output: { trustedTypes: true },
		shadowed: "trustedTypes"
	}
];

/** @type {Configuration[]} */
module.exports = cases.map(({ shadowed, ...config }, index) => ({
	mode: "production",
	devtool: false,
	target: "web",
	...config,
	output: { chunkFilename: `${index}.[id].js`, ...config.output },
	optimization: { minimize: false },
	plugins: [expectWrappedFor(shadowed)]
}));
