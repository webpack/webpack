"use strict";

/** @import { ResolveRequest, ResolveContext } from "enhanced-resolve" */
/** @import { SyncBailHook } from "tapable" */
/** @import { Configuration, Resolver } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	resolve: {
		plugins: [
			{
				/**
				 * @param {Resolver} resolver resolver
				 */
				apply(resolver) {
					/** @type {Resolver["hooks"] & { file: SyncBailHook<[ResolveRequest, ResolveContext], void> }} */
					(resolver.hooks).file.tap("Test", (request) => {
						if (request.path === "/index.js") {
							throw new Error("Trying to resolve as absolute path");
						}
					});
				}
			}
		]
	}
};
