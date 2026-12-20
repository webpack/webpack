"use strict";

const path = require("path");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: `browserslist:${path.join(__dirname, ".browserslistrc")}:production`,
	plugins: [
		(compiler) => {
			compiler.hooks.compilation.tap("Test", (compilation) => {
				expect(compilation.options.output.environment).toMatchInlineSnapshot(`
			Object {
			  "arrowFunction": false,
			  "asyncFunction": false,
			  "bigIntLiteral": false,
			  "const": false,
			  "deferImport": false,
			  "destructuring": false,
			  "document": true,
			  "domAppendRemove": false,
			  "domIterable": false,
			  "dynamicImport": false,
			  "dynamicImportInWorker": false,
			  "forOf": false,
			  "generator": false,
			  "globalThis": false,
			  "hasOwn": false,
			  "importMetaDirnameAndFilename": false,
			  "let": false,
			  "logicalAssignment": false,
			  "methodShorthand": false,
			  "module": false,
			  "modulePreload": false,
			  "nodeBuiltinModuleGetter": false,
			  "nodePrefixForCoreModules": false,
			  "objectAssign": false,
			  "optionalChaining": false,
			  "sourceImport": false,
			  "spread": false,
			  "symbol": false,
			  "templateLiteral": false,
			  "topLevelAwait": false,
			  "uint8ArrayFromBase64": false,
			}
		`);
				expect(compilation.options.externalsPresets).toMatchInlineSnapshot(`
			Object {
			  "bun": false,
			  "deno": false,
			  "electron": false,
			  "electronMain": false,
			  "electronPreload": false,
			  "electronRenderer": false,
			  "node": false,
			  "nodeModules": false,
			  "nwjs": false,
			  "web": true,
			}
		`);
			});
		}
	]
};
