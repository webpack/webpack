"use strict";

const { execFileSync } = require("child_process");
const path = require("path");

/** @typedef {(input: Record<string, string>) => Promise<{ code: string }>} Minify */

/** @type {[string, string, string, string][]} */
const CASES = [
	["javascript/js-minify", "a.js", "var first = 1 + 1;", "var first=2;"],
	["css/css-minify", "a.css", "a { color : red ; }", "a{color:red}"],
	["html/html-minify", "a.html", "<p class=' a '>b</p>", "<p class=a>b"],
	[
		"html/xml-minify",
		"a.svg",
		"<svg>\n<g ></g>\n</svg>",
		"<svg>\n<g/>\n</svg>"
	],
	["json/json-minify", "a.json", '{ "a": 1 }', '{"a":1}']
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
const [file, name, code] = process.argv.slice(1);
const minify = require(file);
if (minify.getEmbeddedTypes) minify.getEmbeddedTypes();
minify({ [name]: code }).then((result) => process.stdout.write(result.code));
`;

describe("minimizers in a worker", () => {
	it.each(CASES)("should run %s by its path", (name, file, code, expected) => {
		const minifier = path.resolve(__dirname, `../../lib/${name}.js`);

		const minify = /** @type {Minify & { path: string }} */ (require(minifier));

		expect(minify.path).toBe(minifier);
		expect(
			execFileSync(process.execPath, ["-e", RUN, minifier, file, code], {
				encoding: "utf8"
			})
		).toBe(expected);
	});

	// How a `minimizer-webpack-plugin` that does not read `path` runs them.
	it.each(CASES.filter(([name]) => name !== "html/xml-minify"))(
		"should run %s from its source",
		async (name, file, code, expected) => {
			const source = /** @type {Minify} */ (
				require(`../../lib/${name}`)
			).toString();
			// eslint-disable-next-line no-new-func
			const load = new Function("require", `"use strict";return ${source}`);
			const minify = /** @type {Minify} */ (load(() => require("../../lib")));

			await expect(minify({ [file]: code })).resolves.toMatchObject({
				code: expected
			});
		}
	);
});
