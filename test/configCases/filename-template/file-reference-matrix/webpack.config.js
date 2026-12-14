"use strict";

// Every way a runtime loads a file, against every filename shape that has broken one
// of them: each build loads a JavaScript chunk, a WebAssembly binary and, on the web,
// a stylesheet chunk, so a loader reaching a file other than the one emitted fails.

const webpack = require("../../../../");
const supportsWorker = require("../../../helpers/supportsWorker");

/** @import { Configuration } from "../../../../" */

/**
 * Each target with the loaders it picks; `css` and `worker` add a stylesheet chunk and a
 * web worker, which loads its chunks with `importScripts` or `import()`.
 * @type {{ name: string, target: string | string[], module?: boolean, css?: boolean, worker?: boolean }[]}
 */
const LOADERS = [
	{ name: "jsonp", target: "web", css: true, worker: true },
	{ name: "import", target: "web", module: true, css: true, worker: true },
	{ name: "import-scripts", target: "webworker" },
	{ name: "require", target: "node" },
	{ name: "async-node", target: "async-node" },
	{ name: "node-import", target: "node", module: true },
	{ name: "universal", target: ["web", "node"], module: true }
];

/**
 * Filename shapes, each spelled for a chunk and a WebAssembly binary under `dir`, which
 * keeps the files of the builds sharing the output directory apart.
 * An empty `publicPath` leaves a name-first URL to read as a scheme (`it:x`).
 * @type {{ name: string, chunk: (dir: string, ext: string) => string | (() => string), wasm: (dir: string) => string, publicPath?: string }[]}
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
		name: "encoded",
		chunk: (dir, ext) => `${dir}/ü %25 d/[name].${ext}`,
		wasm: (dir) => `${dir}/ü %25 d/[hash].wasm`
	},
	{
		name: "name-first",
		chunk: (dir, ext) => `[name].${dir}.${ext}`,
		wasm: (dir) => `[hash].${dir}.wasm`,
		publicPath: ""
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
				webassemblyModuleFilename: shape.wasm(name),
				...(shape.publicPath !== undefined && { publicPath: shape.publicPath })
			},
			optimization: { chunkIds: "named" },
			// the `q?x#y` chunk is named `q_x_y` on purpose, which webpack warns about
			ignoreWarnings: [/contains '\?' or '#'/],
			experiments: { asyncWebAssembly: true, css: Boolean(loader.css) },
			plugins: [
				new webpack.DefinePlugin({
					// Windows forbids `:` in a file name
					COLON: JSON.stringify(process.platform !== "win32"),
					CSS: JSON.stringify(Boolean(loader.css)),
					// Bun imports a module worker's relative specifier as a path, so it
					// reads `%25` and `?v=` literally instead of as a URL's
					WORKER: JSON.stringify(
						Boolean(loader.worker) &&
							supportsWorker() &&
							!(loader.module && process.versions.bun)
					)
				})
			]
		});
	}
}
