"use strict";

const base = {
	target: "web",
	devtool: false,
	node: { __dirname: false },
	experiments: { css: true }
};

const cssRule = {
	test: /\.css$/,
	type: "css/auto"
};

const sharedOptimization = {
	splitChunks: {
		cacheGroups: {
			styles: {
				test: /\.css$/,
				name: "styles",
				chunks: /** @type {const} */ ("all"),
				enforce: true
			}
		}
	}
};

module.exports = /** @type {import("../../../../").Configuration[]} */ ([
	{
		...base,
		name: "link",
		mode: "development",
		devtool: "source-map",
		entry: { main: "./chunk.js", second: "./second.js" },
		plugins: [
			{
				apply(compiler) {
					const name = "ChunkWithoutGroup";
					compiler.hooks.thisCompilation.tap(name, (compilation) => {
						compiler.webpack.css.CssModulesPlugin.getCompilationHooks(
							compilation
						).orderModules.tap(name, (chunk, modules) =>
							chunk.name === "ungrouped" ? modules : undefined
						);
						compilation.hooks.afterOptimizeChunks.tap(name, () => {
							const { chunkGraph } = compilation;
							const entrypoint = compilation.entrypoints.get("main");
							if (!entrypoint) throw new Error("Expected the main entrypoint");
							const entry = entrypoint.getEntrypointChunk();
							const chunk = compilation.addChunk("ungrouped");
							chunk.runtime = entry.runtime;
							for (const module of chunkGraph.getChunkModulesIterable(entry)) {
								if (module.is("css")) {
									chunkGraph.connectChunkAndModule(chunk, module);
								}
							}
						});
					});
				}
			}
		],
		output: {
			filename: "link.development.[name].js",
			cssFilename: "link.development.[name].css"
		}
	},
	{
		...base,
		name: "link-production",
		mode: "production",
		entry: { main: "./chunk.js", second: "./second.js" },
		output: {
			filename: "link.production.[name].js",
			cssFilename: "link.production.[name].css"
		}
	},
	{
		...base,
		name: "shared",
		mode: "development",
		devtool: "source-map",
		entry: { first: "./second.js", main: "./shared.js" },
		optimization: sharedOptimization,
		output: { filename: "shared.[name].js", cssFilename: "shared.[name].css" }
	},
	{
		...base,
		name: "conflict",
		mode: "development",
		entry: {
			first: ["./shared-layer.css", "./conflict.js"],
			main: "./conflict.js"
		},
		optimization: sharedOptimization,
		output: {
			filename: "conflict.[name].js",
			cssFilename: "conflict.[name].css"
		}
	},
	{
		...base,
		name: "text",
		mode: "development",
		devtool: "source-map",
		entry: "./text.js",
		output: { filename: "text.js" },
		module: { rules: [{ ...cssRule, parser: { exportType: "text" } }] }
	},
	{
		...base,
		name: "css-style-sheet",
		mode: "development",
		devtool: "source-map",
		entry: "./sheet.js",
		output: { filename: "sheet.js" },
		module: {
			rules: [{ ...cssRule, parser: { exportType: "css-style-sheet" } }]
		}
	},
	{
		...base,
		name: "html",
		mode: "development",
		entry: { main: ["./page-test.js", "./page.html"] },
		output: { filename: "page.js" },
		experiments: { html: true, css: true }
	}
]);
