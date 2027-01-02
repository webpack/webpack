"use strict";

const { execFileSync } = require("child_process");
const path = require("path");
const { fixture } = require("../helpers/fixture");

/** @import { FixtureLanguage } from "../helpers/fixture.js" */
/** @typedef {(input: Record<string, string>) => Promise<{ code: string }>} Minify */

/** @type {[string, string, FixtureLanguage, string, string][]} */
const CASES = [
	[
		"javascript/js-minify",
		"a.js",
		"javascript",
		"javascript-minifier-mangling-a-syntax-tree-should-keep-the-names-asked-for-and-2",
		"function outer(){return 3}outer();"
	],
	[
		"css/css-minify",
		"a.css",
		"css",
		"css-minify-export-minifies-through-the-public-entry",
		"a{color:red}"
	],
	[
		"html/html-minify",
		"a.html",
		"html",
		"html-minify-an-answered-style-attribute-that-changes-its-quoting-keeps-an-answer-2",
		"<p style=color:red>x"
	],
	[
		"html/xml-minify",
		"a.svg",
		"xml",
		"svg-data-urls-should-minify-one-with-the-xml-minifier-quoting-with-on-a-tie-2",
		'<svg a="\'" b="x"/>'
	],
	[
		"json/json-minify",
		"a.json",
		"json",
		"json-minify-should-drop-whitespace-between-tokens-and-keep-every-token-as-written",
		'{"id":9007199254740993,"precise":1.50,"huge":-1E+400,"list":[1,2],"text":"keep  \\"these\\"  spaces\\\\","unicode":"\\u0020 \\n"}'
	]
];

// As in a worker, with nothing named `webpack` installed: a minimizer that asks
// for it by name there gets another copy, or none.
const RUN = `
const Module = require("module");
const resolve = Module._resolveFilename;
Module._resolveFilename = function (request, ...args) {
	if (request === "webpack") throw new Error("resolved webpack by name");
	return resolve.call(this, request, ...args);
};
const [file, name, code] = process.argv.slice(-3);
const minify = require(file);
if (minify.getEmbeddedTypes) minify.getEmbeddedTypes();
minify({ [name]: code }).then((result) => process.stdout.write(result.code));
`;

describe("minimizers in a worker", () => {
	it.each(CASES)(
		"should run %s by its path",
		(name, file, lang, input, expected) => {
			const minifier = path.resolve(__dirname, `../../lib/${name}.js`);

			const minify = /** @type {Minify & { path: string }} */ (
				require(minifier)
			);

			expect(minify.path).toBe(minifier);
			expect(
				execFileSync(
					process.execPath,
					["-e", RUN, minifier, file, fixture(lang, input)],
					{
						encoding: "utf8"
					}
				)
			).toBe(expected);
		}
	);

	it.each(CASES)("should not hand the path of %s to a wrapper", (name) => {
		const minify = /** @type {Minify} */ (require(`../../lib/${name}`));

		const copied = Object.keys(Object.assign(() => {}, minify));

		expect(copied).toContain("filter");
		expect(copied).not.toContain("path");
	});

	// How a `minimizer-webpack-plugin` that does not read `path` runs them.
	it.each(CASES.filter(([name]) => name !== "html/xml-minify"))(
		"should run %s from its source",
		async (name, file, lang, input, expected) => {
			const source = /** @type {Minify} */ (
				require(`../../lib/${name}`)
			).toString();
			// eslint-disable-next-line no-new-func
			const load = new Function("require", `"use strict";return ${source}`);
			const minify = /** @type {Minify} */ (load(() => require("../../lib")));

			await expect(
				minify({ [file]: fixture(lang, input) })
			).resolves.toMatchObject({
				code: expected
			});
		}
	);
});
