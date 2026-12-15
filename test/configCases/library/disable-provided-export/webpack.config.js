"use strict";

const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
module.exports = [
	{
		entry: "./module.js",
		optimization: {
			providedExports: false
		},
		output: {
			module: true,
			library: {
				type: "module"
			}
		},
		externals: ["react"],
		externalsType: "module"
	},
	{
		entry: "./modern-module.js",
		optimization: {
			providedExports: false
		},
		output: {
			module: true,
			library: {
				type: "modern-module",
				export: ["lib2"]
			}
		}
	},
	{
		entry: "./commonjs-static.js",
		optimization: {
			providedExports: false
		},
		output: {
			library: {
				type: "commonjs-static"
			}
		}
	},
	{
		entry: {
			varLib: {
				import: "./commonjs-static.js",
				library: {
					type: "var",
					name: "LibVar"
				}
			},
			bundle3: {
				import: "./module.js",
				library: {
					type: "module"
				}
			}
		},
		optimization: {
			providedExports: false
		},
		output: {
			filename: "[name].mjs"
		},
		externals: ["react"],
		externalsType: "module"
	},
	{
		entry: "./run.js",
		plugins: [
			new webpack.BannerPlugin({
				raw: true,
				banner: `
					import lib1Default, { foo, React } from './bundle0.mjs';
					import { lib2 } from './bundle1.mjs';
					import lib4Default, { foo as lib4Foo, React as lib4React } from './bundle3.mjs';

					import { createRequire } from 'module';
					const require = createRequire(import.meta.url);

					const { lib3 } = require("./bundle2.js");

					let libModule = { default: lib1Default, foo, React };
					let libModernModule = { default: lib2};
					let libCommonjsStatic = { default: lib3 };
					let libModuleAfterVar = { default: lib4Default, foo: lib4Foo, React: lib4React };
					`
			}),
			{
				apply(compiler) {
					compiler.hooks.done.tap(
						{
							name: "disable-provided-export",
							stage: 100
						},
						() => {
							expect(
								compiler.hooks.compilation.taps.filter(
									(tap) => tap.name === "FlagDependencyExportsPlugin"
								)
							).toHaveLength(1);
						}
					);
				}
			}
		],
		output: {
			module: true,
			enabledLibraryTypes: ["var", "module", "modern-module"],
			library: {
				type: "module"
			}
		},
		optimization: {
			providedExports: false
		}
	}
];
