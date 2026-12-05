"use strict";

const fs = require("fs");
const path = require("path");
const calls = require("./calls");

module.exports = {
	afterExecute(options) {
		/**
		 * @param {string} file an emitted file
		 * @returns {string | undefined} its text, or undefined where none was emitted
		 */
		const read = (file) => {
			const at = path.join(options.output.path, file);
			return fs.existsSync(at) ? fs.readFileSync(at, "utf8") : undefined;
		};
		/** @type {Record<string, { code: string | undefined, comments: string | undefined }>} */
		const emitted = {};
		const names = fs
			.readdirSync(options.output.path)
			.filter((file) => file.endsWith(".css"))
			.map((file) => file.slice(0, -".css".length))
			.sort();
		for (const name of names) {
			emitted[name] = {
				code: read(`${name}.css`),
				comments: read(`${name}.css.LICENSE.txt`)
			};
		}
		// Named, so the merged case's numbered snapshots keep their numbers.
		expect(emitted).toMatchSnapshot("extract-comments");

		// The map is composed back to the input, past the comments taken out; the
		// appended banner is one more segment.
		/**
		 * @param {string} name a stylesheet's name
		 * @returns {string} its map's mappings
		 */
		const mappings = (name) =>
			JSON.parse(/** @type {string} */ (read(`${name}.css.map`))).mappings;
		expect(mappings("true")).toBe("AAAU,YAAuB,aAAyC,W");
		expect(mappings("false")).toBe("UAAU,YAAuB,yCAAyC");

		// Each predicate is asked about every comment, with its place.
		expect(calls).toEqual({
			extractTwo: [
				'[[{"value":"! one ","line":1,"col":0}],false]',
				'[[{"value":" plain ","line":1,"col":22}],false]',
				'[[{"value":"! one ","line":1,"col":46}],false]',
				'[[{"value":" @license two ","line":1,"col":56}],true]',
				'[[{"value":"# sourceMappingURL=a.map ","line":1,"col":85}],false]'
			],
			extractOne: [
				'[[{"value":"! one ","line":1,"col":0}],true]',
				'[[{"value":" plain ","line":1,"col":22}],false]',
				'[[{"value":"! one ","line":1,"col":46}],true]',
				'[[{"value":" @license two ","line":1,"col":56}],false]',
				'[[{"value":"# sourceMappingURL=a.map ","line":1,"col":85}],false]'
			],
			keepPlain: [
				'[[" plain "],true]',
				'[["# sourceMappingURL=a.map "],false]'
			],
			extractNone: [
				'[[{"value":"! a ","line":1,"col":0}],false]',
				'[[{"value":" b ","line":3,"col":1}],false]',
				'[[{"value":" c ","line":4,"col":5}],false]'
			]
		});
	}
};
