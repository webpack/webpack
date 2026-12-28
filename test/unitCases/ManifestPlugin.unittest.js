"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const webpack = require("../..");

describe("ManifestPlugin chunk keys", () => {
	it.each([
		["main", "chunks/[id].[contenthash:8].js"],
		["0", "chunks/[id].[contenthash:8].js"],
		["0", "[id].js"]
	])(
		"keeps distinct chunk files for entry %s with filename %s",
		async (entryName, sharedFilename) => {
			const context = fs.mkdtempSync(
				path.join(os.tmpdir(), "webpack-manifest-")
			);
			const outputPath = path.join(context, "dist");
			fs.writeFileSync(
				path.join(context, "index.js"),
				'import "./shared.js"; console.log("zero");'
			);
			fs.writeFileSync(
				path.join(context, "other.js"),
				'import "./shared.js"; console.log("other");'
			);
			fs.writeFileSync(
				path.join(context, "shared.js"),
				'console.log("shared", globalThis.location);'
			);
			const compiler = webpack({
				context,
				mode: "production",
				entry: { [entryName]: "./index.js", other: "./other.js" },
				output: {
					path: outputPath,
					filename: ({ chunk }) =>
						chunk && chunk.name ? "entry/[name].js" : sharedFilename,
					chunkFilename: sharedFilename,
					publicPath: "/"
				},
				optimization: {
					chunkIds: "size",
					splitChunks: {
						chunks: "all",
						cacheGroups: {
							default: false,
							defaultVendors: false,
							shared: { test: /shared\.js$/, name: false, enforce: true }
						}
					}
				},
				plugins: [new webpack.ManifestPlugin()]
			});

			try {
				const stats = await /** @type {Promise<import("../..").Stats>} */ (
					new Promise((resolve, reject) => {
						compiler.run((err, stats) =>
							err || !stats
								? reject(err || new Error("Missing stats"))
								: resolve(stats)
						);
					})
				);
				expect(stats.hasErrors()).toBe(false);
				const chunks =
					stats.toJson({ all: false, chunks: true, ids: true }).chunks || [];
				const shared = chunks.find(
					(chunk) => chunk.names && chunk.names.length === 0
				);
				if (!shared || !shared.files) throw new Error("Missing shared chunk");
				expect(shared.id).toBe(0);
				const [sharedFile] = shared.files;
				const manifest = JSON.parse(
					fs.readFileSync(path.join(outputPath, "manifest.json"), "utf8")
				);
				const key =
					entryName === "main"
						? "0.js"
						: sharedFile === "0.js"
							? "0.js~1"
							: sharedFile;
				expect(manifest.assets[key]).toEqual({ file: `/${sharedFile}` });
				for (const name of [entryName, "other"]) {
					expect(manifest.assets[`${name}.js`]).toEqual({
						file: `/entry/${name}.js`
					});
					expect(manifest.entrypoints[name].imports).toEqual([
						key,
						`${name}.js`
					]);
				}
				expect(Object.keys(manifest.assets)).toHaveLength(3);
			} finally {
				await new Promise((resolve, reject) =>
					compiler.close((err) => (err ? reject(err) : resolve(undefined)))
				);
				fs.rmSync(context, { recursive: true, force: true });
			}
		}
	);
});
