"use strict";

const { ModuleFederationPlugin } = require("../../../../").container;

/** @import { Configuration } from "../../../../" */
/** @typedef {NonNullable<ConstructorParameters<typeof ModuleFederationPlugin>[0]["shared"]>} Shared */

/**
 * @param {boolean} eager whether the shared modules are eager
 * @returns {Shared} one shared module per way of consuming it
 */
const createShared = (eager) => {
	const common = { version: "1.0.0", requiredVersion: "^1.0.0", eager };
	return {
		any: { ...common, import: "./lib?any", requiredVersion: false },
		version: { ...common, import: "./lib?version", strictVersion: false },
		"strict-version": {
			...common,
			import: "./lib?strict-version",
			strictVersion: true
		},
		singleton: {
			...common,
			import: "./lib?singleton",
			singleton: true,
			requiredVersion: false
		},
		"singleton-version": {
			...common,
			import: "./lib?singleton-version",
			singleton: true,
			strictVersion: false
		},
		"strict-singleton-version": {
			...common,
			import: "./lib?strict-singleton-version",
			singleton: true,
			strictVersion: true
		}
	};
};

/** @type {Configuration[]} */
module.exports = [
	{
		entry: {},
		output: { uniqueName: "remote" },
		plugins: [
			new ModuleFederationPlugin({
				name: "remote",
				library: { type: "commonjs-module" },
				filename: "remote.js",
				exposes: { "./consumers": "./consumers.js" },
				shared: createShared(true)
			})
		]
	},
	{
		output: { filename: "host.js", uniqueName: "host" },
		plugins: [new ModuleFederationPlugin({ shared: createShared(false) })]
	}
];
