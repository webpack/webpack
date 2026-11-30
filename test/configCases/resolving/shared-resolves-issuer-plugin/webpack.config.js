"use strict";

/** @import { Resolver } from "enhanced-resolve" */

class IssuerPlugin {
	/**
	 * Resolves `./virtual` to a target picked by the issuer.
	 * @param {Resolver} resolver the resolver
	 * @returns {void}
	 */
	apply(resolver) {
		const target = resolver.ensureHook("resolve");
		resolver
			.getHook("resolve")
			.tapAsync("IssuerPlugin", (request, resolveContext, callback) => {
				if (request.request !== "./virtual") return callback();
				const issuer = /** @type {string} */ (
					request.context &&
						/** @type {{ issuer?: string }} */ (request.context).issuer
				);
				const name = /a\.js$/.test(issuer) ? "./a-target.js" : "./b-target.js";
				resolver.doResolve(
					target,
					{ ...request, request: name },
					"issuer",
					resolveContext,
					callback
				);
			});
	}
}

/** @type {import("../../../../").Configuration} */
module.exports = {
	resolve: {
		// the cache suite turns `cache` on, which would turn `resolve.cache` on too
		cache: false,
		plugins: [new IssuerPlugin()]
	}
};
