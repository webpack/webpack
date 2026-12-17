"use strict";

const webpack = require("webpack");

/** @typedef {import("webpack").Compiler["watchFileSystem"]} WatchFileSystem */

describe("WatchIgnorePlugin", () => {
	it.each(["g", "y"])(
		"ignores every path a regexp with the %s flag matches",
		(flags) => {
			const compiler = webpack({ context: __dirname });
			/** @type {string[]} */
			const watched = [];
			/** @type {NonNullable<WatchFileSystem>} */
			const recording = {
				watch(files) {
					watched.push(...files);
					return {
						close: () => {},
						pause: () => {},
						getFileTimeInfoEntries: () => new Map(),
						getContextTimeInfoEntries: () => new Map()
					};
				}
			};
			compiler.watchFileSystem = recording;
			new webpack.WatchIgnorePlugin({
				paths: [new RegExp(".*ignored", flags)]
			}).apply(compiler);
			compiler.hooks.afterEnvironment.call();
			/** @type {NonNullable<WatchFileSystem>} */ (compiler.watchFileSystem)
				.watch(
					["/ignored-a.js", "/ignored-b.js", "/kept.js"],
					[],
					[],
					0,
					{},
					() => {},
					() => {}
				)
				.close();
			expect(watched).toEqual(["/kept.js"]);
		}
	);
});
