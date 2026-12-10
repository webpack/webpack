"use strict";

const fs = require("fs");
const path = require("path");
const { EntryPlugin } = require("../../../../");

/** @import { Configuration, ConfigurationEnv, Compiler } from "../../../../" */

const PLUGIN_NAME = "ChildRunPlugin";

/** @type {(env: ConfigurationEnv | undefined, options: { testPath: string }) => Configuration} */
module.exports = (env, { testPath }) => {
	const recordsPath = path.join(testPath, "records.json");
	return {
		recordsPath,
		plugins: [
			/**
			 * @param {Compiler} compiler compiler
			 */
			(compiler) => {
				/**
				 * @returns {string | null} the records file content, if it exists
				 */
				const readRecords = () =>
					fs.existsSync(recordsPath)
						? fs.readFileSync(recordsPath, "utf8")
						: null;
				compiler.hooks.make.tapAsync(PLUGIN_NAME, (compilation, callback) => {
					const recordsBefore = readRecords();
					const child = compilation.createChildCompiler(
						PLUGIN_NAME,
						{ path: path.join(testPath, "child"), filename: "child.js" },
						[
							new EntryPlugin(compiler.context, "./index.js", {
								name: "child"
							})
						]
					);
					child.outputFileSystem = compiler.outputFileSystem;
					child.run((err) => {
						if (err) return callback(err);
						// the parent writes the records file only after its own emit
						if (readRecords() !== recordsBefore) {
							return callback(new Error("the child wrote the records file"));
						}
						callback();
					});
				});
			}
		]
	};
};
