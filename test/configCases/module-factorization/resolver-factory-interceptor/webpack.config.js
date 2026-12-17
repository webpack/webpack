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
				// a factory interceptor taps the normal resolver hook only once it is created
				compiler.resolverFactory.hooks.resolver.intercept({
					factory(type, hook) {
						if (type !== "normal") return hook;
						hook.tap("IssuerResolve", (resolver) => {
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
						return hook;
					}
				});
			}
		}
	]
};
