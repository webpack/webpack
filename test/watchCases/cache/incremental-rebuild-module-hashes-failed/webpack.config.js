"use strict";

const { RuntimeModule } = require("../../../../");

/** @import { Compilation, Configuration } from "webpack" */

const PLUGIN_NAME = "ThrowingOnceRuntimeModulePlugin";

class ThrowingOnceRuntimeModule extends RuntimeModule {
	/**
	 * @param {boolean} throws whether generating it throws
	 */
	constructor(throws) {
		super("throwing once");
		this.throws = throws;
	}

	/**
	 * Generates runtime code for this runtime module.
	 * @returns {string} runtime code
	 */
	generate() {
		if (this.throws) {
			throw new Error("generate of the throwing runtime module failed");
		}
		return "";
	}
}

/**
 * @param {Compilation} compilation the compilation
 * @returns {string | undefined} the line saying how many module hashes were reused
 */
const reusedLine = (compilation) => {
	const entries = compilation.logging.get("webpack.Compilation") || [];
	for (const entry of entries) {
		const text = (entry.args || []).join(" ");
		if (text.includes("module hashes reused")) return text;
	}
};

/** @type {Configuration} */
module.exports = {
	mode: "development",
	optimization: {
		emitOnErrors: true
	},
	plugins: [
		(compiler) => {
			let step = 0;
			compiler.hooks.thisCompilation.tap(PLUGIN_NAME, (compilation) => {
				compilation.hooks.additionalTreeRuntimeRequirements.tap(
					PLUGIN_NAME,
					(chunk) => {
						// by the source, so a fresh build of a step throws as the watch build does
						let throws = false;
						for (const module of compilation.modules) {
							const source = module.originalSource();
							if (source && String(source.source()).includes('"a-0"')) {
								throws = true;
							}
						}
						compilation.addRuntimeModule(
							chunk,
							new ThrowingOnceRuntimeModule(throws)
						);
					}
				);
			});
			compiler.hooks.done.tap(PLUGIN_NAME, (stats) => {
				// a runtime module's hash failed in the build before, so each
				// kept module's hashes are checked for a failed one as they are copied
				const line = reusedLine(stats.compilation);
				const expected =
					step++ === 0
						? undefined
						: "1 module hashes reused from the previous build";
				if (line !== expected) {
					stats.compilation.errors.push(
						new compiler.webpack.WebpackError(`unexpected: ${line}`)
					);
				}
			});
		}
	]
};
