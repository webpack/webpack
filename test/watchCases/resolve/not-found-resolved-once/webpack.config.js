"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Compilation, Compiler, Configuration } from "../../../../" */

// exists from step 2 on
const REQUEST = "./missing";

/**
 * Times the resolver ran `REQUEST` in this build, split by whether it
 * collected a log for the error details.
 */
const passes = { plain: 0, logged: 0 };
/** @type {string[]} */
const details = [];
/** @type {string | undefined} */
let firstDetails;
let resolved = false;

/**
 * @param {Compiler} compiler compiler
 * @returns {{ plain: number, logged: number, resolved: boolean }} expected passes for the current build
 */
const expected = (compiler) => {
	const step = Number(currentWatchStep.step);
	if (step === 2) return { plain: 1, logged: 0, resolved: true };
	// the comparison build runs without a cache; the watched one keeps a memory cache
	const warm = compiler.options.cache !== false && step > 0;
	// the plain pass fails, and the logged one, run for the error details, must
	// not go through the cache, which has no log to give
	return { plain: warm ? 0 : 1, logged: 1, resolved: false };
};

/** @type {Configuration} */
module.exports = {
	externals: [
		// resolves what might be external and bundles it when that fails, as Next.js does for every import
		({ context, request, getResolve }, callback) => {
			if (request !== "./a") return callback();
			/** @type {NonNullable<typeof getResolve>} */
			(getResolve)()(
				/** @type {string} */ (context),
				REQUEST,
				(/** @type {(Error & { details?: string }) | null=} */ err, result) => {
					if (err) details.push(String(err.details));
					else resolved = Boolean(result);
					callback();
				}
			);
		}
	],
	plugins: [
		{
			apply(compiler) {
				// after WebpackOptionsApply, so the resolver is the one ResolverCachePlugin caches
				compiler.hooks.afterResolvers.tap("Test", () => {
					compiler.resolverFactory.hooks.resolver
						.for("normal")
						.tap("Test", (resolver) => {
							resolver
								.getHook("parsedResolve")
								.tap(
									{ name: "Test", stage: -1000 },
									(request, resolveContext) => {
										if (request.request !== REQUEST) return;
										if (typeof resolveContext.log === "function") {
											passes.logged++;
										} else {
											passes.plain++;
										}
									}
								);
						});
				});
				compiler.hooks.thisCompilation.tap("Test", () => {
					passes.plain = 0;
					passes.logged = 0;
					details.length = 0;
					resolved = false;
				});
				compiler.hooks.afterCompile.tap(
					"Test",
					(/** @type {Compilation} */ compilation) => {
						/**
						 * @param {string} message what differs
						 */
						const fail = (message) => {
							compilation.errors.push(
								new compiler.webpack.WebpackError(message)
							);
						};
						const want = expected(compiler);
						const actual = { ...passes, resolved };
						if (JSON.stringify(actual) !== JSON.stringify(want)) {
							fail(
								`resolved ${REQUEST} ${JSON.stringify(
									actual
								)}, expected ${JSON.stringify(want)}`
							);
						}
						if (want.resolved) return;
						if (details.length !== 1) {
							fail(`got ${details.length} errors for ${REQUEST}, expected 1`);
							return;
						}
						const text = details[0];
						// each path tried is listed once, without the cache's own resolve
						const tried = text.match(/missing\.js doesn't exist/g) || [];
						if (tried.length !== 1 || text.includes("Cache miss")) {
							fail(`error details list the paths tried again:\n${text}`);
						}
						if (firstDetails === undefined) {
							firstDetails = text;
						} else if (text !== firstDetails) {
							fail(
								`error details changed on a cached build:\n${text}\nexpected:\n${firstDetails}`
							);
						}
					}
				);
			}
		}
	]
};
