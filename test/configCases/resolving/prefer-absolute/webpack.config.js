"use strict";

/** @import { ResolveRequest, ResolveContext } from "enhanced-resolve" */
/** @import { SyncBailHook } from "tapable" */
/** @import { Configuration, Resolver } from "../../../../" */

/** @type {Configuration} */

module.exports = {
	resolve: {
		preferAbsolute: true,
		plugins: [
			{
				/**
				 * @param {Resolver} resolver resolver
				 */
				apply(resolver) {
					/** @type {Resolver["hooks"] & { file: SyncBailHook<[ResolveRequest, ResolveContext], void> }} */
					(resolver.hooks).file.tap("Test", (request) => {
						if (
							/test.configCases.*test.configCases/.test(
								/** @type {string} */
								(request.path)
							)
						) {
							throw new Error("Trying to resolve as root path");
						}
					});
				}
			}
		]
	}
};
