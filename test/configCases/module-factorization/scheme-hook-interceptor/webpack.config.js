"use strict";

const path = require("path");
const { pathToFileURL } = require("url");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	plugins: [
		{
			apply(compiler) {
				compiler.hooks.normalModuleFactory.tap("IssuerScheme", (factory) => {
					// a call interceptor on one scheme's hook routes by issuer without a tap
					factory.hooks.resolveForScheme.for("file").intercept({
						call(resource, data) {
							if (resource.resource !== "file:///virtual") return;
							const issuer = path.basename(data.contextInfo.issuer);
							resource.resource = pathToFileURL(
								path.resolve(__dirname, `target-${issuer}`)
							).href;
						}
					});
				});
			}
		}
	]
};
