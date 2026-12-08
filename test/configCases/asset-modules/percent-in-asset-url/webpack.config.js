"use strict";

const assert = require("assert");
const path = require("path");

let absolutePublicPath = "";
const assetModuleFilename = "[name]%50[ext][query][fragment]";

module.exports = /** @type {import("../../../../").Configuration[]} */ ([
	{
		target: "node",
		entry: "./node-auto.js",
		output: { module: true, assetModuleFilename },
		module: {
			parser: { javascript: { importMeta: { resolve: true } } },
			rules: [{ test: /\.txt$/, type: "asset/resource" }]
		}
	},
	{
		target: "node",
		entry: "./node-unc.js",
		output: {
			module: true,
			publicPath: "//server/share/",
			assetModuleFilename
		},
		module: { rules: [{ test: /\.txt$/, type: "asset/resource" }] }
	},
	{
		target: "node",
		entry: "./node-empty.js",
		output: { module: true, publicPath: "", assetModuleFilename },
		module: { rules: [{ test: /\.txt$/, type: "asset/resource" }] }
	},
	{
		target: "node",
		entry: "./node-commonjs.js",
		output: {
			publicPath: "",
			assetModuleFilename: () => "[name]%50[ext]"
		},
		module: { rules: [{ test: /\.txt$/, type: "asset/resource" }] }
	},
	{
		target: "web",
		entry: "./web.js",
		output: {
			module: true,
			publicPath: "/cdn%20files/",
			assetModuleFilename
		},
		module: {
			rules: [
				{ test: /\.txt$/, type: "asset/resource" },
				{
					test: /override\.txt$/,
					generator: { publicPath: "/custom%20files/" }
				}
			]
		}
	},
	{
		target: "web",
		entry: {
			markup: ["./page.html", "./build-time-css-entry.js", "./markup.js"]
		},
		plugins: [
			{
				apply(compiler) {
					compiler.hooks.compilation.tap("ExecuteCssAsset", (compilation) => {
						const publicPath = "https://example.com/cdn%20/";
						compilation.hooks.executeModule.tap(
							{ name: "ExecuteCssAsset", stage: -100 },
							({ module }, { chunk, chunkGraph, __webpack_require__ }) => {
								const entryName = module.nameForCondition();
								if (
									!entryName ||
									!entryName.endsWith("build-time-css-entry.js")
								) {
									return;
								}
								for (const asset of chunkGraph.getChunkModulesIterable(chunk)) {
									const assetName = asset.nameForCondition();
									if (!assetName || !assetName.endsWith("style-asset.svg")) {
										continue;
									}
									const url =
										__webpack_require__ &&
										__webpack_require__(asset.identifier());
									if (url !== `${publicPath}style-asset%2550.svg`) {
										throw new Error(`Wrong build-time asset URL: ${url}`);
									}
									return;
								}
								throw new Error("Missing CSS asset");
							}
						);
						compilation.hooks.finishModules.tapAsync(
							"ExecuteCssAsset",
							(modules, done) => {
								for (const module of modules) {
									const entryName = module.nameForCondition();
									if (
										entryName &&
										entryName.endsWith("build-time-css-entry.js")
									) {
										compilation.executeModule(
											module,
											{ entryOptions: { publicPath } },
											(err) => done(err)
										);
										return;
									}
								}
								done(new Error("Missing build-time entry"));
							}
						);
					});
				}
			}
		],
		experiments: { css: true, html: true },
		externals: { fs: "commonjs fs", path: "commonjs path" },
		node: { __dirname: false },
		output: {
			assetModuleFilename,
			cssFilename: "markup.css",
			htmlFilename: "markup.html",
			publicPath: "auto"
		},
		module: {
			parser: {
				css: { urlHints: [{ test: /style-asset\.svg$/, preload: true }] }
			},
			rules: [
				{ test: /\.txt$/, type: "asset/resource" },
				{ test: /\.svg$/, type: "asset/resource" },
				{
					test: /override\.txt$/,
					generator: { publicPath: "/images%20dir/" }
				}
			]
		}
	},
	{
		target: "node",
		entry: "./node-override.js",
		output: {
			publicPath: "https://example.com/public%20files/",
			assetModuleFilename
		},
		module: {
			rules: [
				{ test: /\.txt$/, type: "asset/resource" },
				{ test: /override\.txt$/, generator: { publicPath: "" } },
				{
					resourceQuery: "?build-time",
					type: "javascript/auto",
					use: "./build-time-loader.js"
				}
			]
		}
	},
	{
		target: "node",
		entry: "./node-static.js",
		output: { assetModuleFilename },
		plugins: [
			{
				apply(compiler) {
					const outputPath = /** @type {string} */ (
						compiler.options.output.path
					);
					assert(outputPath);
					absolutePublicPath = `/${outputPath
						.split(path.sep)
						.slice(1)
						.join("/")}/`;
					compiler.options.output.publicPath = absolutePublicPath;
				}
			}
		],
		module: {
			rules: [
				{ test: /\.txt$/, type: "asset/resource" },
				{
					test: /override\.txt$/,
					generator: { publicPath: () => absolutePublicPath }
				}
			]
		}
	},
	{
		target: "node",
		entry: "./node-runtime.js",
		output: { publicPath: "", assetModuleFilename },
		module: { rules: [{ test: /\.txt$/, type: "asset/resource" }] }
	},
	{
		target: "web",
		entry: "./web-empty.js",
		output: { module: true, publicPath: "", assetModuleFilename },
		module: { rules: [{ test: /\.txt$/, type: "asset/resource" }] }
	}
]);
