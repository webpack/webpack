/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Sean Larkin @thelarkinn
*/

"use strict";

const formatSize = require("../util/formatSize");
const WebpackError = require("./WebpackError");

/** @import { EntrypointDetails } from "../performance/SizeLimitsPlugin.js" */

class EntrypointsOverSizeLimitWarning extends WebpackError {
	/**
	 * Creates an instance of EntrypointsOverSizeLimitWarning.
	 * @param {EntrypointDetails[]} entrypoints the entrypoints
	 * @param {number} entrypointLimit the size limit
	 */
	constructor(entrypoints, entrypointLimit) {
		const entrypointList = entrypoints
			.map(
				(entrypoint) =>
					`\n  ${entrypoint.name} (${formatSize(
						entrypoint.size
					)})\n${entrypoint.files.map((asset) => `      ${asset}`).join("\n")}`
			)
			.join("");
		super(`entrypoint size limit: The following entrypoint(s) combined asset size exceeds the recommended limit (${formatSize(
			entrypointLimit
		)}). This can impact web performance.
Entrypoints:${entrypointList}\n`);

		/** @type {string} */
		this.name = "EntrypointsOverSizeLimitWarning";
		this.code = "WARN_WEBPACK_ENTRYPOINTS_OVER_SIZE_LIMIT";
		/** @type {EntrypointDetails[]} */
		this.entrypoints = entrypoints;
	}
}

/** @type {typeof EntrypointsOverSizeLimitWarning} */
module.exports = EntrypointsOverSizeLimitWarning;
