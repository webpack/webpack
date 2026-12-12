"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: ["browserslist"],
	plugins: [
		(compiler) => {
			compiler.hooks.compilation.tap("Test", (compilation) => {
				expect(compilation.options.output.environment).toMatchInlineSnapshot(`
			Object {
			  "arrowFunction": true,
			  "asyncFunction": true,
			  "bigIntLiteral": true,
			  "const": true,
			  "deferImport": false,
			  "destructuring": true,
			  "document": false,
			  "domAppendRemove": false,
			  "domIterable": false,
			  "dynamicImport": true,
			  "dynamicImportInWorker": true,
			  "forOf": true,
			  "generator": true,
			  "globalThis": true,
			  "hasOwn": true,
			  "importMetaDirnameAndFilename": true,
			  "let": true,
			  "logicalAssignment": true,
			  "methodShorthand": true,
			  "module": true,
			  "modulePreload": false,
			  "nodeBuiltinModuleGetter": true,
			  "nodePrefixForCoreModules": true,
			  "objectAssign": true,
			  "optionalChaining": true,
			  "sourceImport": false,
			  "spread": true,
			  "symbol": true,
			  "templateLiteral": true,
			  "topLevelAwait": true,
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
			  "node": true,
			  "nodeModules": false,
			  "nwjs": false,
			  "web": false,
			}
		`);
			});
		}
	]
};
