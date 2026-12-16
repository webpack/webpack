"use strict";

const fs = require("fs");
const path = require("path");

/** @import { RawSourceMap } from "webpack-sources" */

module.exports = {
	restartCompiler: true,
	/**
	 * @param {number} index configuration index
	 * @param {{ output: { filename: string } }} options compiler options
	 * @returns {string} bundle for the transition
	 */
	findBundle: (index, options) => `./${options.output.filename}`,
	/**
	 * @param {{ devtoolCase?: string, readCssMap?: () => RawSourceMap | undefined }} scope bundle scope
	 * @param {{ name: string, output: { path: string, filename: string } }} options compiler options
	 * @returns {void}
	 */
	moduleScope(scope, options) {
		scope.devtoolCase = options.name;
		/** @returns {RawSourceMap | undefined} inlined CSS map in the emitted bundle */
		scope.readCssMap = () => {
			const bundle = fs.readFileSync(
				path.join(options.output.path, options.output.filename),
				"utf8"
			);
			const match =
				/sourceMappingURL=data:application\/json;charset=utf-8;base64,([\w+/=]+)/.exec(
					bundle
				);
			return match
				? JSON.parse(Buffer.from(match[1], "base64").toString("utf8"))
				: undefined;
		};
	}
};
