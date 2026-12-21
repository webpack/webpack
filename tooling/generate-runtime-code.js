"use strict";

const major = Number(process.versions.node.split(".", 1)[0]);
if (major < 16) {
	throw new Error("Node.js 16+ required to build embedded WASM");
}

const fs = require("fs");
const path = require("path");
const prettier = require("prettier");
const { jsMinify } = require("..").javascript;

// When --write is set, files will be written in place
// Otherwise it only prints outdated files
const doWrite = process.argv.includes("--write");

const files = ["lib/sharing/semver.js"];

/**
 * The exports of a file in `files`: its runtime functions, whose source text
 * is minified into the matching `...RuntimeCode` export.
 * @typedef {Record<string, { toString(): string }>} RuntimeCodeExports
 */

(async () => {
	for (const file of files) {
		const filePath = path.resolve(__dirname, "..", file);
		const content = fs.readFileSync(filePath, "utf8");

		// `require` of a computed path is untyped, the files only export functions
		/** @type {RuntimeCodeExports} */
		const exports = require(`../${file}`);

		const regexp =
			/\n\/\/#region runtime code: (.+)\n[\s\S]+?\/\/#endregion\n/g;

		/** @type {Map<string, string>} */
		const replaces = new Map();

		let match = regexp.exec(content);
		while (match) {
			const [fullMatch, name] = match;
			const originalCode = exports[name].toString();
			// WHY: Runtime code exports must be written as arrow functions
			// with a block body, in the form:
			//
			//   (args) => {
			//     ...
			//   }
			//
			// This constraint allows this script to reliably extract the
			// function arguments and body for minification and runtime
			// code generation. Do not use function declarations or
			// expression-bodied arrows here.

			const header =
				/** @type {RegExpExecArray} */
				(/^\(?([^=)]+)\)?\s=> \{/.exec(originalCode));

			if (!header) {
				throw new Error(
					`Runtime export "${name}" in ${file} must be an arrow function ` +
						"with a block body: (args) => { ... }"
				);
			}

			const body = originalCode.slice(header[0].length, -1);
			const result = await jsMinify(
				{
					"input.js": body
				},
				undefined,
				{
					compress: true,
					mangle: true,
					ecma: 5,
					toplevel: true,
					parse: {
						// eslint-disable-next-line camelcase
						bare_returns: true
					}
				}
			);

			if (!result.code) {
				throw new Error(`No code generated for ${name} in ${file}`);
			}

			const args = header[1];
			if (/`|const|let|=>|\.\.\./.test(result.code)) {
				throw new Error(`Code Style of ${name} in ${file} is too high`);
			}
			let templateLiteral = false;
			const code = result.code
				.replace(/\\/g, "\\\\")
				.replace(/'/g, "\\'")
				.replace(/function\(([^)]+)\)/g, (m, /** @type {string} */ args) => {
					templateLiteral = true;
					return `\${runtimeTemplate.supportsArrowFunction() ? '${
						args.includes(",") ? `(${args})` : args
					}=>' : 'function(${args})'}`;
				});
			replaces.set(
				fullMatch,
				`
//#region runtime code: ${name}
/**
 * @param {RuntimeTemplate} runtimeTemplate the runtime template of the output
 * @returns {string} the runtime code of the function
 */
module.exports.${name}RuntimeCode = runtimeTemplate => \`var ${name} = \${runtimeTemplate.basicFunction("${args}", [
	"// see webpack/${file} for original code",
	${templateLiteral ? `\`${code}\`` : `'${code}'`}
])}\`;
//#endregion
`
			);
			match = regexp.exec(content);
		}

		const prettierConfig = await prettier.resolveConfig(filePath);
		const newContent = await prettier.format(
			content.replace(
				regexp,
				(match) => /** @type {string} */ (replaces.get(match))
			),
			{ filepath: filePath, ...prettierConfig }
		);

		if (newContent !== content) {
			if (doWrite) {
				fs.writeFileSync(filePath, newContent, "utf8");
				console.error(`${file} updated`);
			} else {
				console.error(`${file} need to be updated`);
				process.exitCode = 1;
			}
		}
	}
})();
