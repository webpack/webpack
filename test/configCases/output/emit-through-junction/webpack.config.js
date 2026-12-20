"use strict";

const fs = require("fs");

/** @import { Compiler, Configuration, ConfigurationEnv } from "../../../../" */

/**
 * Emit through a directory junction or symlink to verify the build does not
 * stall at the emit phase (#5915). `output.path` is a junction pointing at the
 * real output directory the test runner reads from, so assets are written by
 * traversing it.
 * @type {(env: ConfigurationEnv | undefined, argv: { testPath: string }) => Configuration}
 */
module.exports = (env, { testPath }) => {
	const link = `${testPath}-via-junction`;
	return {
		output: {
			path: link
		},
		plugins: [
			/** @param {Compiler} compiler compiler */
			(compiler) => {
				compiler.hooks.environment.tap("EmitThroughJunction", () => {
					if (!fs.existsSync(link)) {
						// real NTFS junction on Windows, symlink on POSIX
						fs.symlinkSync(testPath, link, "junction");
					}
				});
			}
		]
	};
};
