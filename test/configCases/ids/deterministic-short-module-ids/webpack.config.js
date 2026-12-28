"use strict";

const path = require("path");
const webpack = require("../../../../");

/**
 * @param {{ selects?: boolean, numeric?: boolean }} kind what the variant asks for
 * @returns {import("../../../../").WebpackPluginInstance} the plugin
 */
const definition = ({ selects = false, numeric = false }) =>
	new webpack.DefinePlugin({
		__TEST_SELECTS__: JSON.stringify(selects),
		__TEST_NUMERIC__: JSON.stringify(numeric)
	});

/** @type {import("../../../../").Configuration[]} */
module.exports = [
	{
		optimization: { moduleIds: "deterministic" },
		plugins: [definition({})]
	},
	{
		mode: "production",
		plugins: [definition({})]
	},
	{
		optimization: { moduleIds: false },
		plugins: [
			definition({ selects: true }),
			new webpack.ids.DeterministicModuleIdsPlugin({
				context: path.resolve(__dirname, "files"),
				salt: 1,
				test: (module) => !module.identifier().endsWith("file1.js")
			}),
			new webpack.ids.NaturalModuleIdsPlugin()
		]
	},
	{
		optimization: { moduleIds: false },
		plugins: [
			definition({ numeric: true }),
			new webpack.ids.DeterministicModuleIdsPlugin({ maxLength: 3 })
		]
	}
];
