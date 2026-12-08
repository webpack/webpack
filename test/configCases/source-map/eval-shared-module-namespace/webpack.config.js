"use strict";

const path = require("path");

/** @import { Configuration, WebpackPluginInstance } from "../../../../" */
/** @import { CachedSource, Source } from "webpack-sources" */

/** @type {WebpackPluginInstance} */
const checkSharedSourceCache = {
	apply(compiler) {
		const { JavascriptModulesPlugin } = compiler.webpack.javascript;
		compiler.hooks.compilation.tap("CheckSharedSourceCache", (compilation) => {
			const hooks = JavascriptModulesPlugin.getCompilationHooks(compilation);
			/** @type {Source} */
			let originalSource;
			/** @type {Map<Source, Map<string, Source>>} */
			const results = new Map();
			/** @type {Map<Source, () => number>} */
			const readCounts = new Map();
			let cacheHits = 0;
			hooks.renderModuleContent.tap(
				{ name: "CheckSharedSourceCache", stage: -10000 },
				(source, module) => {
					if (module.nameForCondition() === path.join(__dirname, "shared.js")) {
						originalSource = source;
						if (
							compiler.options.devtool === "eval" &&
							!readCounts.has(source)
						) {
							const original = /** @type {CachedSource} */ (source).original();
							const read = original.source.bind(original);
							let reads = 0;
							original.source = () => {
								reads++;
								return read();
							};
							readCounts.set(source, () => reads);
						}
					}
					return source;
				}
			);
			hooks.renderModuleContent.tap(
				{ name: "CheckSharedSourceCache", stage: 10000 },
				(source, module, { chunk }) => {
					if (module.nameForCondition() === path.join(__dirname, "shared.js")) {
						const namespace = compilation.getPath(
							compilation.options.output.devtoolNamespace,
							{ chunk }
						);
						let namespaces = results.get(originalSource);
						if (namespaces === undefined) {
							namespaces = new Map();
							results.set(originalSource, namespaces);
						}
						const previous = namespaces.get(namespace);
						if (previous !== undefined) {
							expect(source).toBe(previous);
							cacheHits++;
						}
						namespaces.set(namespace, source);
					}
					return source;
				}
			);
			compilation.hooks.afterSeal.tap("CheckSharedSourceCache", () => {
				for (const [source, readCount] of readCounts) {
					const before = readCount();
					source.source();
					expect(readCount()).toBeGreaterThan(before);
				}
				if (
					results.size > 0 &&
					compilation.options.output.devtoolNamespace === "library-fixed"
				) {
					expect(cacheHits).toBe(2);
				}
			});
		});
	}
};

/** @type {Configuration[]} */
const configurations = [];
for (const devtool of ["eval", "eval-source-map"]) {
	for (const reuseNamespace of [false, true]) {
		configurations.push({
			mode: "development",
			devtool,
			entry: { alpha: "./index.js", beta: "./index.js", gamma: "./index.js" },
			output: {
				filename: `${devtool}-${reuseNamespace ? "fixed" : "named"}-[name].js`,
				devtoolNamespace: reuseNamespace ? "library-fixed" : "library-[name]"
			},
			plugins: [checkSharedSourceCache]
		});
	}
}

module.exports = configurations;
