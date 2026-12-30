"use strict";

const path = require("path");
const webpack = require("../../../../");

/**
 * @param {{ selects?: boolean, length?: number }} kind what the variant asks for
 * @returns {import("../../../../").WebpackPluginInstance} the plugin
 */
const definition = ({ selects = false, length = 2 }) =>
	new webpack.DefinePlugin({
		__TEST_SELECTS__: JSON.stringify(selects),
		__TEST_LENGTH__: JSON.stringify(length)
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
			definition({ length: 3 }),
			new webpack.ids.DeterministicModuleIdsPlugin({ maxLength: 3 })
		]
	},
	{
		optimization: { moduleIds: false },
		plugins: [
			definition({ length: 3 }),
			new webpack.ids.DeterministicModuleIdsPlugin({ fixedLength: true })
		]
	},
	{
		optimization: { moduleIds: false },
		plugins: [
			definition({ length: 1 }),
			new webpack.ids.DeterministicModuleIdsPlugin({
				maxLength: 1,
				fixedLength: true
			})
		]
	},
	{
		optimization: { moduleIds: false },
		plugins: [
			// 16 modules want 80 ids, more than one character holds.
			definition({ length: 2 }),
			new webpack.ids.DeterministicModuleIdsPlugin({ maxLength: 1 })
		]
	}
];
