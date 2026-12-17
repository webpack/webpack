"use strict";

const path = require("path");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	resolve: { cacheWithContext: false },
	plugins: [
		{
			apply(compiler) {
				compiler.hooks.normalModuleFactory.tap("IssuerScheme", (factory) => {
					factory.hooks.resolveForScheme.intercept({
						factory(/** @type {string} */ scheme, hook) {
							if (scheme === "issuer") {
								hook.tap("IssuerScheme", (resource, data) => {
									const issuer = path.basename(data.contextInfo.issuer);
									resource.path = path.resolve(__dirname, `target-${issuer}`);
									resource.resource = resource.path;
									resource.query = "";
									resource.fragment = "";
									return true;
								});
							}
							return hook;
						}
					});
				});
			}
		}
	]
};
