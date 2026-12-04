"use strict";

const path = require("path");
const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {(env: Env, options: TestOptions) => Configuration[]} */
module.exports = (env, { testPath }) => {
	const readIdsPath = path.resolve(testPath, "read-module-ids.json");
	const mergeIdsPath = path.resolve(testPath, "merge-module-ids.json");
	const updateIdsPath = path.resolve(testPath, "update-module-ids.json");
	const readMissingIdsPath = path.resolve(
		testPath,
		"read-missing-module-ids.json"
	);
	const mergeOneMissingIdsPath = path.resolve(
		testPath,
		"merge-one-missing-module-ids.json"
	);
	const mergeTwoMissingIdsPath = path.resolve(
		testPath,
		"merge-two-missing-module-ids.json"
	);
	const updateTwoMissingIdsPath = path.resolve(
		testPath,
		"update-two-missing-module-ids.json"
	);

	/**
	 * @param {string} name config name
	 * @param {string} testCase test case name
	 * @param {"read" | "merge" | "update"} mode sync mode
	 * @param {string} idsPath path to module ids JSON
	 * @returns {Configuration} webpack configuration
	 */
	const createMissingConfig = (name, testCase, mode, idsPath) => ({
		name,
		dependencies: ["create-for-missing"],
		entry: "./missing.js",
		mode: "production",
		target: "node",
		node: {
			__dirname: false
		},
		optimization: {
			moduleIds: false,
			concatenateModules: false,
			minimizer: []
		},
		plugins: [
			new webpack.DefinePlugin({
				"process.env.TEST_CASE": JSON.stringify(testCase),
				"process.env.IDS_FILE": JSON.stringify(path.basename(idsPath))
			}),
			new webpack.ids.DeterministicModuleIdsPlugin({
				maxLength: 3,
				fixedLength: true,
				failOnConflict: true,
				salt: 1
			}),
			new webpack.experiments.ids.SyncModuleIdsPlugin({
				path: idsPath,
				mode
			})
		]
	});

	return [
		{
			name: "create-for-read",
			mode: "production",
			target: "node",
			node: {
				__dirname: false
			},
			optimization: {
				moduleIds: false,
				concatenateModules: false,
				minimizer: []
			},
			plugins: [
				new webpack.ids.DeterministicModuleIdsPlugin({
					maxLength: 3,
					fixedLength: true,
					failOnConflict: true
				}),
				new webpack.experiments.ids.SyncModuleIdsPlugin({
					path: readIdsPath,
					mode: "create"
				})
			]
		},
		{
			name: "read",
			dependencies: ["create-for-read"],
			mode: "production",
			target: "node",
			node: {
				__dirname: false
			},
			optimization: {
				moduleIds: false,
				concatenateModules: false,
				minimizer: []
			},
			plugins: [
				new webpack.ids.DeterministicModuleIdsPlugin({
					maxLength: 3,
					fixedLength: true,
					failOnConflict: true,
					salt: 1
				}),
				new webpack.experiments.ids.SyncModuleIdsPlugin({
					path: readIdsPath,
					mode: "read"
				})
			]
		},
		{
			name: "create-for-merge",
			entry: "./merge.js",
			mode: "production",
			target: "node",
			node: {
				__dirname: false
			},
			optimization: {
				moduleIds: false,
				concatenateModules: false,
				minimizer: []
			},
			plugins: [
				new webpack.ids.DeterministicModuleIdsPlugin({
					maxLength: 3,
					fixedLength: true,
					failOnConflict: true
				}),
				new webpack.experiments.ids.SyncModuleIdsPlugin({
					path: mergeIdsPath,
					mode: "create"
				})
			]
		},
		{
			name: "merge",
			dependencies: ["create-for-merge"],
			entry: "./merge.js",
			mode: "production",
			target: "node",
			node: {
				__dirname: false
			},
			optimization: {
				moduleIds: false,
				concatenateModules: false,
				minimizer: []
			},
			plugins: [
				new webpack.ids.DeterministicModuleIdsPlugin({
					maxLength: 3,
					fixedLength: true,
					failOnConflict: true,
					salt: 1
				}),
				new webpack.experiments.ids.SyncModuleIdsPlugin({
					path: mergeIdsPath,
					mode: "merge"
				})
			]
		},
		{
			name: "create-for-update",
			entry: ["./update.js", "./b.js", "./c.js"],
			mode: "production",
			target: "node",
			node: {
				__dirname: false
			},
			optimization: {
				moduleIds: false,
				concatenateModules: false,
				minimizer: []
			},
			plugins: [
				new webpack.ids.DeterministicModuleIdsPlugin({
					maxLength: 3,
					fixedLength: true,
					failOnConflict: true
				}),
				new webpack.experiments.ids.SyncModuleIdsPlugin({
					path: updateIdsPath,
					mode: "create"
				})
			]
		},
		{
			name: "update",
			dependencies: ["create-for-update"],
			entry: "./update.js",
			mode: "production",
			target: "node",
			node: {
				__dirname: false
			},
			optimization: {
				moduleIds: false,
				concatenateModules: false,
				minimizer: []
			},
			plugins: [
				new webpack.ids.DeterministicModuleIdsPlugin({
					maxLength: 3,
					fixedLength: true,
					failOnConflict: true,
					salt: 1
				}),
				new webpack.experiments.ids.SyncModuleIdsPlugin({
					path: updateIdsPath,
					mode: "update"
				})
			]
		},
		{
			name: "create-for-missing",
			entry: "./missing.js",
			mode: "production",
			target: "node",
			node: {
				__dirname: false
			},
			optimization: {
				moduleIds: false,
				concatenateModules: false,
				minimizer: []
			},
			plugins: [
				new webpack.DefinePlugin({
					"process.env.TEST_CASE": JSON.stringify("create")
				}),
				new webpack.ids.DeterministicModuleIdsPlugin({
					maxLength: 3,
					fixedLength: true,
					failOnConflict: true
				}),
				new webpack.experiments.ids.SyncModuleIdsPlugin({
					path: readMissingIdsPath,
					mode: "create"
				}),
				new webpack.experiments.ids.SyncModuleIdsPlugin({
					path: mergeOneMissingIdsPath,
					mode: "create"
				}),
				new webpack.experiments.ids.SyncModuleIdsPlugin({
					path: mergeTwoMissingIdsPath,
					mode: "create"
				}),
				new webpack.experiments.ids.SyncModuleIdsPlugin({
					path: updateTwoMissingIdsPath,
					mode: "create"
				})
			]
		},
		createMissingConfig(
			"read-missing-one",
			"read-one",
			"read",
			readMissingIdsPath
		),
		createMissingConfig(
			"read-missing-two",
			"read-two",
			"read",
			readMissingIdsPath
		),
		createMissingConfig(
			"merge-missing-one",
			"merge-one",
			"merge",
			mergeOneMissingIdsPath
		),
		createMissingConfig(
			"merge-missing-two",
			"merge-two",
			"merge",
			mergeTwoMissingIdsPath
		),
		createMissingConfig(
			"update-missing-two",
			"update-two",
			"update",
			updateTwoMissingIdsPath
		)
	];
};
