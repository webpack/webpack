"use strict";

/** @import { Compiler, Configuration } from "webpack" */

const PLUGIN_NAME = "AsiDeclarationBoundariesPlugin";

/**
 * Checks erased export boundaries and snapshots the emitted code.
 * @param {Compiler} compiler compiler
 * @returns {void}
 */
const plugin = (compiler) => {
	compiler.hooks.compilation.tap(
		PLUGIN_NAME,
		(compilation, { normalModuleFactory }) => {
			normalModuleFactory.hooks.parser
				.for("javascript/auto")
				.tap(PLUGIN_NAME, (parser) => {
					parser.hooks.export.tap(
						{ name: PLUGIN_NAME, path: true, stage: -10 },
						(path, statement) => {
							if (parser.state.module.resource.endsWith("declarations.js")) {
								expect(parser.isAsiPosition(path.start(statement))).toBe(false);
							}
						}
					);
				});
			compilation.hooks.afterProcessAssets.tap(PLUGIN_NAME, (assets) => {
				for (const name of Object.keys(assets)) {
					expect(assets[name].source()).toMatchSnapshot(name);
				}
			});
		}
	);
};

/** @type {Configuration[]} */
module.exports = [false, true].map((concatenateModules) => ({
	mode: "production",
	devtool: false,
	optimization: {
		minimize: false,
		concatenateModules,
		usedExports: false,
		moduleIds: "named"
	},
	plugins: [plugin]
}));
