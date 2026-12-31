"use strict";

const { BannerPlugin } = require("../../../../");

/** @import { Configuration, EntryObject } from "../../../../" */

const SHEBANG = "#!/usr/bin/env node";

/** @type {EntryObject} */
const entry = {
	bundle0: { import: "./index.js", filename: "bundle0.js" }
};
for (const name of [
	"single",
	"instances",
	"placeholder",
	"conflict",
	"order",
	"repeat"
]) {
	// Both entries of a pair have the same content, so they share one file
	for (const suffix of ["a", "b"]) {
		entry[`${name}-${suffix}`] = {
			import: "./cli.js",
			filename: `[contenthash].${name}.js`
		};
	}
}

/** @type {Configuration} */
module.exports = {
	target: "node",
	node: { __dirname: false },
	entry,
	optimization: { minimize: false },
	plugins: [
		new BannerPlugin({ test: /\.single\.js$/, banner: SHEBANG, raw: true }),
		new BannerPlugin({
			test: /\.single\.js$/,
			banner: 'console.log("[name]");',
			raw: true,
			footer: true
		}),
		new BannerPlugin({ test: /\.instances\.js$/, banner: SHEBANG, raw: true }),
		new BannerPlugin({
			test: /\.instances\.js$/,
			banner: SHEBANG,
			raw: true,
			entryOnly: true
		}),
		new BannerPlugin({
			test: /\.placeholder\.js$/,
			banner: `${SHEBANG}\n// [name]`,
			raw: true
		}),
		new BannerPlugin({
			test: /\.conflict\.js$/,
			banner: ({ chunk }) =>
				`${SHEBANG} --title=${/** @type {string} */ (chunk.name)}`,
			raw: true
		}),
		new BannerPlugin({ test: /\.order\.js$/, banner: SHEBANG, raw: true }),
		new BannerPlugin({ test: /\.order\.js$/, banner: "license" }),
		new BannerPlugin({ test: /\.repeat\.js$/, banner: "/* x */", raw: true }),
		new BannerPlugin({
			test: /\.repeat\.js$/,
			banner: "/* x */",
			raw: true,
			footer: true
		})
	]
};
