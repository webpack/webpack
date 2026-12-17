"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Configuration } from "../../../../../" */

module.exports = {
	/**
	 * @param {Configuration} options the part's configuration
	 */
	afterExecute(options) {
		const dir = /** @type {string} */ (
			/** @type {NonNullable<Configuration["output"]>} */ (options.output).path
		);
		/**
		 * @param {string} file an emitted file
		 * @returns {string | undefined} its text, if it was emitted
		 */
		const read = (file) => {
			const target = path.join(dir, file);
			return fs.existsSync(target)
				? fs.readFileSync(target, "utf8")
				: undefined;
		};
		/** @type {Record<string, unknown>} */
		const emitted = {};
		for (const name of [
			"comments-string.js",
			"comments-regexp.js",
			"lines.js",
			"lines-mapped.js",
			"handler.js",
			"handler-mapped.js",
			"nothing.js"
		]) {
			const map = read(`${name}.map`);
			const { names, sources, sourcesContent, mappings } =
				map === undefined ? {} : JSON.parse(map);
			emitted[name] = {
				code: read(name),
				license: read(`${name}.LICENSE.txt`),
				map:
					map === undefined
						? undefined
						: { names, sources, sourcesContent, mappings }
			};
		}
		expect(emitted).toMatchSnapshot("js-minify-emitted-assets");
		// A global or sticky pattern keeps and extracts what the plain one does.
		for (const name of ["comments-global.js", "comments-sticky.js"]) {
			const code = /** @type {string} */ (read(name));
			expect([
				code.replace(name, "comments-regexp.js"),
				read(`${name}.LICENSE.txt`)
			]).toEqual([
				read("comments-regexp.js"),
				read("comments-regexp.js.LICENSE.txt")
			]);
		}
	}
};
