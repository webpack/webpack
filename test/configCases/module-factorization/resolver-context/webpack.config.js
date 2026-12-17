"use strict";

const path = require("path");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	resolve: { cache: false, unsafeCache: false, cacheWithContext: true },
	plugins: [
		{
			apply(compiler) {
				compiler.resolverFactory.hooks.resolver
					.for("normal")
					.tap("IssuerResolve", (resolver) => {
						resolver
							.getHook("resolve")
							.tapAsync("IssuerResolve", (request, context, callback) => {
								if (request.request !== "./virtual") return callback();
								const { issuer } = /** @type {{ issuer: string }} */ (
									request.context
								);
								resolver.doResolve(
									resolver.getHook("resolve"),
									{
										...request,
										request: path.resolve(
											__dirname,
											`target-${path.basename(issuer)}`
										)
									},
									null,
									context,
									callback
								);
							});
					});
			}
		}
	]
};
