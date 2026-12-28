"use strict";

const path = require("path");
const webpack = require("../../../");

/** @import { WebpackPluginFunction, Configuration } from "../../../" */

/**
 * Names the given chunks by their own content, which `output` alone cannot do for
 * some chunks and not others.
 * @param {string[]} names chunk names to rename
 * @returns {WebpackPluginFunction} the plugin
 */
const nameConsumersByContent = (names) => (compiler) => {
	compiler.hooks.compilation.tap("NameConsumersByContent", (compilation) => {
		compilation.hooks.afterChunks.tap("NameConsumersByContent", (chunks) => {
			for (const chunk of chunks) {
				const chunkName = chunk.name;
				if (typeof chunkName === "string" && names.includes(chunkName)) {
					chunk.filenameTemplate = "[name].[contenthash].mjs";
				}
			}
		});
	});
};

/**
 * One analyzable-ESM build. `name` is both the output subdir and the label; `extra`
 * overrides entry/output/plugins to trigger a single analyzable-import limitation.
 * @param {string} name case name
 * @param {Configuration} extra per-case overrides
 * @returns {Configuration} configuration
 */
const base = (name, extra = {}) => ({
	name,
	mode: "development",
	entry: extra.entry || "./index",
	plugins: extra.plugins,
	devtool: extra.devtool === undefined ? false : extra.devtool,
	module: extra.module,
	optimization: extra.optimization,
	output: {
		module: true,
		path: path.resolve(
			__dirname,
			`../../js/stats/analyzable-esm-fallbacks/${name}`
		),
		filename: "[name].mjs",
		chunkFilename: "[name].mjs",
		publicPath: "auto",
		...extra.output
	}
});

/** @type {Configuration[]} */
module.exports = [
	// Analyzable: the loader holds `import("./async.mjs")`, read by chunk id.
	base("analyzable"),
	// Also analyzable: a chunk in several groups still dedupes through `.ei`'s
	// `installedChunks` bookkeeping, so sharing does not need the runtime form.
	base("shared-chunk", { entry: { a: "./a", b: "./b" } }),
	// Also analyzable: `.ei` runs every `ensureChunk` handler but the JS loader, so a
	// chunk's prefetch/preload children are still injected by `.f.prefetch`.
	base("prefetch", { entry: "./index-prefetch" }),
	// Also analyzable: an empty public path leaves a bare specifier, which is made
	// explicitly relative — the same thing the chunk loader does.
	base("bare-public-path", { output: { publicPath: "" } }),
	// Also analyzable: a native `import()` carries no `fetchPriority`, and the ESM chunk
	// loader ignores the argument, so the hint never forces the runtime form.
	base("fetch-priority", { entry: "./index-fetch-priority" }),
	// Also analyzable: the hot require wraps `.ei` the same way it wraps `.e`, so an
	// update still blocks on an in-flight chunk load.
	base("hmr", { plugins: [new webpack.HotModuleReplacementPlugin()] }),
	// Also analyzable: the public path's hash is filled in by the deferred pass, and
	// nothing here is named by its content, so rewriting a chunk invalidates no name.
	base("templated-public-path", {
		output: { publicPath: "/assets/[fullhash]/" }
	}),
	// Also analyzable: the entry the stand-in lands in is named by its own content and
	// `realContentHash` is off, so nothing repairs that name after the rewrite — the
	// name being baked is folded into the entry's hash before it is taken instead.
	base("content-hash", {
		output: {
			filename: "[name].[contenthash].mjs",
			chunkFilename: "[name].[contenthash].mjs"
		}
	}),
	// Also analyzable: two depths need a per-asset stand-in for the `../` path, and the
	// chunks it lands in are named by their content — the depth is hash-independent, so
	// it reaches those names before they are taken.
	base("shared-depths", {
		entry: "./index-depths",
		plugins: [nameConsumersByContent(["flat", "nested/deep"])]
	}),
	// Every case below must fall back, with the loader holding no map of names.
	base("public-path-override", { entry: "./index-public-path-override" }),
	// `import.meta` does not parse inside the `eval()` this devtool wraps a module in.
	base("eval-devtool", {
		entry: "./index-eval",
		devtool: "eval",
		module: { rules: [{ test: /\.txt$/, type: "asset/resource" }] }
	}),
	// The worker runs its own chunk loader, which a native `import()` is not.
	base("worker-chunk-loading", {
		entry: "./index-worker",
		output: { workerChunkLoading: "async-node" }
	}),
	// An entry that is no worker loading its chunks some other way keeps that runtime.
	base("runtime-chunk-loading", {
		entry: { main: { import: "./index", chunkLoading: "jsonp" } }
	}),
	// Chunks are not read through a native `import()` at all under this format.
	base("chunk-format", { output: { chunkFormat: "array-push" } }),
	// The call site is whatever this names, which is not a native `import()`.
	base("import-function-name", {
		output: { importFunctionName: "__import__" }
	}),
	// Also analyzable: ESM output writes `import.meta` whatever `environment.module`
	// claims, so the url forms bake to match what the bundle already assumes.
	base("environment-module", {
		entry: "./index-asset",
		module: { rules: [{ test: /\.txt$/, type: "asset/resource" }] },
		output: { environment: { module: false, dynamicImport: true } }
	}),
	// Also analyzable: two chunks naming each other are repaired after the fill, so
	// each bakes the other's settled name.
	base("circular", {
		entry: "./index-cycle",
		output: { chunkFilename: "[name].[contenthash].mjs" }
	}),
	// Also analyzable: a relative base is read against the chunk, so it is spelled in
	// the literal instead of being a base the url resolves against.
	base("base-uri", {
		entry: { main: { import: "./index-asset", baseUri: "not-a-url" } },
		module: { rules: [{ test: /\.txt$/, type: "asset/resource" }] },
		output: { publicPath: "./" }
	}),
	// Also analyzable under HMR: every url in the runtime's map is settled at code
	// generation and the update chunk sits with the runtime chunk, so an update that
	// changes the map re-ships it whole.
	base("hmr-css-urls", {
		entry: "./index-css",
		experiments: { css: true },
		plugins: [new webpack.HotModuleReplacementPlugin()]
	}),
	// Also analyzable: a hashed name settled in a round before the runtime chunk's is
	// spelled into the runtime module, so an update that moves it re-ships the map.
	base("hmr-hashed-css", {
		entry: "./index-css",
		experiments: { css: true },
		plugins: [new webpack.HotModuleReplacementPlugin()],
		output: { cssChunkFilename: "[name].[contenthash].css" }
	}),
	// Also analyzable: the entry's own stylesheet is hashed after its runtime module is
	// generated, so the name is filled in from the asset and the update carries the map.
	base("hmr-hashed-css-entry", {
		entry: "./index-css-own",
		experiments: { css: true },
		plugins: [new webpack.HotModuleReplacementPlugin()],
		output: {
			cssFilename: "[name].[contenthash].css",
			cssChunkFilename: "[name].[contenthash].css"
		}
	}),
	// Also analyzable: a name built from the compilation hash exists in no round a chunk
	// is hashed in, so it is filled in later and the update carries the map again.
	base("hmr-fullhash-css", {
		entry: "./index-css",
		experiments: { css: true },
		plugins: [new webpack.HotModuleReplacementPlugin()],
		output: { cssChunkFilename: "[name].[fullhash].css" }
	}),
	// Also analyzable: the runtime chunk sits in `js/` and its update at the root, so the
	// settled name is carried as text behind each asset's own `../` depth.
	base("hmr-hashed-css-depth", {
		entry: "./index-css",
		experiments: { css: true },
		plugins: [new webpack.HotModuleReplacementPlugin()],
		output: {
			filename: "js/[name].mjs",
			cssChunkFilename: "[name].[contenthash].css"
		}
	}),
	// Also analyzable: the hinted script names are read off the chunk hash the same way.
	base("hmr-hashed-prefetch", {
		entry: "./index-prefetch",
		plugins: [new webpack.HotModuleReplacementPlugin()],
		output: { chunkFilename: "[name].[chunkhash].mjs" }
	}),
	// Also analyzable: each runtime is measured against its own update chunk, so one
	// whose id puts that chunk a directory down bakes beside one at the root.
	base("hmr-css-two-depths", {
		entry: { main: "./index-css", "nested/side": "./index-css" },
		experiments: { css: true },
		plugins: [new webpack.HotModuleReplacementPlugin()]
	}),
	// Also analyzable where the update chunk sits at another depth than the runtime
	// chunk: a re-shipped runtime module runs from there, so the depth is read per asset.
	base("hmr-css-depth", {
		entry: "./index-css",
		experiments: { css: true },
		plugins: [new webpack.HotModuleReplacementPlugin()],
		output: { filename: "js/[name].mjs" }
	}),
	// A public path and a chunk name both built from the compilation hash: the fill
	// reads neither from the chunk's own file name nor from the depth the asset is read
	// from, which is all an update brings, so the map keeps the runtime form.
	base("hmr-templated-public-path", {
		plugins: [new webpack.HotModuleReplacementPlugin()],
		output: {
			publicPath: "/assets/[fullhash]/",
			chunkFilename: "[name].[fullhash].mjs"
		}
	}),
	// A chunk both initial and loaded through a public path needing a base is at two
	// urls, which no one literal fits — the bailout names the public paths that would.
	base("served-both-ways", {
		entry: { main: "./index-both", side: "./side-both" },
		module: { rules: [{ test: /\.txt$/, type: "asset/resource" }] },
		output: { publicPath: "assets/" },
		optimization: { splitChunks: { chunks: "all", minSize: 0 } }
	})
];
