"use strict";

const classic = {
	mode: "production",
	target: "node",
	optimization: {
		minimize: false,
		concatenateModules: false,
		splitChunks: {
			cacheGroups: {
				shared: {
					test: /[\\/]shared[\\/]/,
					name: "shared",
					chunks: "async",
					minChunks: 2,
					enforce: true
				}
			}
		}
	}
};

module.exports = [
	classic,
	{
		...classic,
		optimization: {
			...classic.optimization,
			concatenateModules: true
		}
	},
	{
		...classic,
		output: {
			module: true,
			chunkFormat: "module",
			filename: "bundle2.mjs",
			chunkFilename: "chunks/[name].mjs"
		},
		optimization: {
			...classic.optimization,
			concatenateModules: { crossChunkImports: "always" }
		}
	}
];
