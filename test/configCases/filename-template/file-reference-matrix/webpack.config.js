"use strict";

// Every way a runtime loads a file, against every filename shape that has broken one
// of them: each build loads a JavaScript chunk, a WebAssembly binary and, on the web,
// a stylesheet chunk, so a loader reaching a file other than the one emitted fails.

const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {{ name: string, target: string, module?: boolean, css?: boolean }[]} */
const LOADERS = [
	{ name: "jsonp", target: "web", css: true },
	{ name: "import", target: "web", module: true, css: true },
	{ name: "import-scripts", target: "webworker" },
	{ name: "require", target: "node" },
	{ name: "async-node", target: "async-node" },
	{ name: "node-import", target: "node", module: true }
];

/**
 * Filename shapes, each spelled for a chunk and a WebAssembly binary under `dir`, which
 * keeps the files of the builds sharing the output directory apart.
 * @type {{ name: string, chunk: (dir: string, ext: string) => string | (() => string), wasm: (dir: string) => string }[]}
 */
const SHAPES = [
	{
		name: "query",
		chunk: (dir, ext) => `${dir}/[name].${ext}?v=[contenthash:8]`,
		wasm: (dir) => `${dir}/[hash].wasm?v=1`
	},
	{
		name: "fragment",
		chunk: (dir, ext) => `${dir}/[name].${ext}#fragment`,
		wasm: (dir) => `${dir}/[hash].wasm#fragment`
	},
	{
		name: "percent",
		chunk: (dir, ext) => `${dir}/p%41 d/[name].[id].${ext}`,
		wasm: (dir) => `${dir}/p%41 d/[hash].wasm`
	},
	{
		name: "function",
		chunk: (dir, ext) => () => `${dir}/[name].fn.${ext}?q=%41`,
		wasm: (dir) => `${dir}/[hash].fn.wasm?q=%41`
	}
];

/** @type {Configuration[]} */
module.exports = [];

for (const loader of LOADERS) {
	for (const shape of SHAPES) {
		const ext = loader.module ? "mjs" : "js";
		const name = `${loader.name}-${shape.name}`;
		module.exports.push({
			name,
			target: loader.target,
			mode: "development",
			devtool: false,
			module: {
				rules: [
					{
						test: /\.wat$/,
						loader: "wast-loader",
						type: "webassembly/async"
					}
				]
			},
			output: {
				module: loader.module,
				chunkFilename: shape.chunk(name, ext),
				cssChunkFilename: shape.chunk(name, "css"),
				webassemblyModuleFilename: shape.wasm(name)
			},
			optimization: { chunkIds: "named" },
			experiments: { asyncWebAssembly: true, css: Boolean(loader.css) },
			plugins: [
				new webpack.DefinePlugin({ CSS: JSON.stringify(Boolean(loader.css)) })
			]
		});
	}
}
