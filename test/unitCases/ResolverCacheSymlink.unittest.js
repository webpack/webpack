"use strict";

const fs = require("graceful-fs");
const os = require("os");
const path = require("path");
const rimraf = /** @type {{ sync: (path: string) => void }} */ (
	require("rimraf")
);

const webpack = require("../..");

/**
 * @param {string} directory build directory
 * @param {"development" | "production"} mode build mode
 * @param {boolean} hashOnly use only hashes for resolve snapshots
 * @returns {Promise<string>} emitted bundle
 */
const build = (directory, mode, hashOnly) =>
	new Promise((resolve, reject) => {
		const bundle = path.join(directory, "dist", "main.js");
		webpack(
			{
				context: directory,
				mode,
				devtool: false,
				snapshot: hashOnly
					? { resolve: { hash: true, timestamp: false } }
					: undefined,
				entry: "./src/index.js",
				cache: {
					type: "filesystem",
					cacheDirectory: path.join(directory, "cache")
				},
				output: { path: path.dirname(bundle), filename: path.basename(bundle) }
			},
			(err, stats) => {
				if (err) return reject(err);
				if (!stats || stats.hasErrors()) {
					return reject(new Error(stats && stats.toString("errors-only")));
				}
				resolve(fs.readFileSync(bundle, "utf8"));
			}
		);
	});

(process.platform === "win32" ? describe.skip : describe)(
	"filesystem cache with a retargeted file symlink",
	() => {
		for (const [label, mode, hashOnly] of /** @type {const} */ ([
			["development mode", "development", false],
			["production mode", "production", false],
			["hash-only snapshot mode", "development", true]
		])) {
			it(`resolves the new target in ${label}`, async () => {
				const directory = fs.mkdtempSync(
					path.join(os.tmpdir(), "webpack-link-")
				);
				try {
					const src = path.join(directory, "src");
					const link = path.join(src, "link.js");
					fs.mkdirSync(src);
					fs.writeFileSync(
						path.join(src, "index.js"),
						'console.log(require("./link"));'
					);
					for (const target of ["first", "second"]) {
						const folder = path.join(directory, target);
						fs.mkdirSync(folder);
						const entry = path.join(folder, "entry.js");
						// Both targets have identical contents and timestamps, but
						// their relative imports resolve to different modules.
						fs.writeFileSync(entry, 'module.exports = require("./value");');
						fs.utimesSync(entry, 1700000000, 1700000000);
						fs.writeFileSync(
							path.join(folder, "value.js"),
							`module.exports = "${target}-symlink-value";`
						);
					}
					fs.symlinkSync("../first/entry.js", link);
					expect(await build(directory, mode, hashOnly)).toContain(
						"first-symlink-value"
					);

					fs.unlinkSync(link);
					fs.symlinkSync("../second/entry.js", link);
					const bundle = await build(directory, mode, hashOnly);
					expect(bundle).toContain("second-symlink-value");
					expect(bundle).not.toContain("first-symlink-value");
				} finally {
					rimraf.sync(directory);
				}
			});
		}
	}
);
