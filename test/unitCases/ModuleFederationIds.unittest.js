"use strict";

const path = require("path");
const { Volume, createFsFromVolume } = require("memfs");
const webpack = require("../..");

/** @import { InputFileSystem, OutputFileSystem, Stats } from "../../" */

/**
 * @param {string} root build directory
 * @param {boolean} absolute whether to expose an absolute request
 * @param {boolean} named whether to use named IDs with an absolute fallback
 * @returns {Promise<Stats>} stats for the remote
 */
const build = (root, absolute, named) => {
	const context = path.resolve(__dirname, root);
	const fs = createFsFromVolume(
		Volume.fromJSON(
			{
				"fb.js": "module.exports = 42;",
				"mod.js": 'module.exports = require("pkg");',
				"node_modules/pkg/package.json": '{"name":"pkg","version":"1.0.0"}',
				"node_modules/pkg/index.js": "module.exports = 42;"
			},
			context
		)
	);
	const hash = absolute ? "[contenthash]" : "[chunkhash]";
	const compiler = webpack({
		context,
		mode: "production",
		entry: {},
		output: {
			path: path.join(context, "dist"),
			chunkFilename: `[id].${hash}.js`
		},
		optimization: {
			minimize: false,
			moduleIds: named ? "named" : undefined
		},
		plugins: [
			new webpack.container.ModuleFederationPlugin({
				name: "remote",
				filename: `remoteEntry.${hash}.js`,
				exposes: {
					"./mod": absolute ? path.join(context, "mod.js") : "./mod.js"
				},
				shared: {
					pkg: {
						singleton: true,
						requiredVersion: false,
						import: named ? path.join(context, "fb.js") : undefined
					}
				}
			})
		]
	});
	compiler.inputFileSystem = /** @type {InputFileSystem} */ (fs);
	compiler.outputFileSystem = /** @type {OutputFileSystem} */ (fs);
	return new Promise((resolve, reject) => {
		compiler.run((err, stats) => {
			compiler.close((closeErr) => {
				if (err || closeErr || !stats) return reject(err || closeErr);
				resolve(stats);
			});
		});
	});
};

describe("Module Federation build paths", () => {
	it.each([
		{ absolute: true, named: false },
		{ absolute: false, named: false },
		{ absolute: false, named: true }
	])(
		"keeps hashes stable across roots (absolute expose: $absolute, named IDs: $named)",
		async ({ absolute, named }) => {
			const a = await build("runner-a", absolute, named);
			const b = await build("runner-b", absolute, named);
			expect(a.compilation.errors).toEqual([]);
			expect(b.compilation.errors).toEqual([]);
			if (named) {
				for (const { compilation } of [a, b]) {
					const ids = Array.from(compilation.modules, (module) =>
						compilation.chunkGraph.getModuleId(module)
					);
					expect(ids).toContain("webpack/sharing/consume/default/pkg/./fb.js");
				}
			}
			expect(Object.keys(a.compilation.assets).sort()).toEqual(
				Object.keys(b.compilation.assets).sort()
			);
			expect(a.hash).toBe(b.hash);
		}
	);
});
