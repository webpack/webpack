"use strict";

const path = require("path");
const webpack = require("../..");

const { applyWebpackOptionsDefaults, getNormalizedWebpackOptions } =
	require("../..").config;

/** @import { Configuration } from "../../lib/index" */
/** @import { PlatformTargetProperties } from "../../lib/config/target" */

/**
 * @param {Configuration["target"]} target target option
 * @returns {PlatformTargetProperties} resolved platform target properties
 */
const getPlatform = (target) => {
	const normalized = getNormalizedWebpackOptions({ target });
	return /** @type {PlatformTargetProperties} */ (
		applyWebpackOptionsDefaults(normalized).platform
	);
};

describe("platform", () => {
	describe("universal", () => {
		it("is true for the universal target", () => {
			expect(getPlatform("universal").universal).toBe(true);
		});

		it('is true for the ["web", "node"] target', () => {
			expect(getPlatform(["web", "node"]).universal).toBe(true);
		});

		it("is true when the array target also spans a worker", () => {
			expect(getPlatform(["web", "node", "webworker"]).universal).toBe(true);
		});

		it('is true for the ["webworker", "node"] target (worker is web)', () => {
			expect(getPlatform(["webworker", "node"]).universal).toBe(true);
		});

		it("is false for a web-only target", () => {
			expect(getPlatform("web").universal).toBe(false);
		});

		it("is false for a node-only target", () => {
			expect(getPlatform("node").universal).toBe(false);
		});
	});

	describe("browsers", () => {
		const fixtures = path.resolve(__dirname, "../fixtures/browserslist");

		/**
		 * @param {Configuration["target"]} target target option
		 * @param {string=} context context directory
		 * @param {Partial<PlatformTargetProperties>=} platform what `PlatformPlugin` sets
		 * @returns {PlatformTargetProperties} platform of a compiler
		 */
		const getCompilerPlatform = (
			target,
			context = path.parse(__dirname).root,
			platform = undefined
		) =>
			webpack({
				context,
				entry: "./index.js",
				target,
				// No target has none to infer these from.
				output: { chunkFormat: "array-push", chunkLoading: "jsonp" },
				plugins: platform ? [new webpack.config.PlatformPlugin(platform)] : []
			}).platform;

		const defaults = expect.arrayContaining([
			expect.stringMatching(/^chrome /),
			expect.stringMatching(/^firefox /),
			expect.stringMatching(/^op_mini /)
		]);

		it("should be those the target names", () => {
			expect(
				getCompilerPlatform([
					"web",
					"browserslist:chrome 120",
					"browserslist:ie 11, chrome 120"
				]).browsers
			).toEqual(["chrome 120", "ie 11"]);
		});

		it("should be those of the project's config when the target names none", () => {
			expect(
				getCompilerPlatform("web", path.join(fixtures, "default")).browsers
			).toEqual(["chrome 120"]);
		});

		it.each([
			["production", ["ie 11"]],
			["development", ["chrome 120"]]
		])(
			"should be those of the config's %s environment",
			(environment, expected) => {
				const { BROWSERSLIST_ENV } = process.env;
				process.env.BROWSERSLIST_ENV = environment;
				try {
					// A directory each, as what is read for one is remembered.
					expect(
						getCompilerPlatform(
							"web",
							path.join(fixtures, "environments", environment)
						).browsers
					).toEqual(expected);
				} finally {
					if (BROWSERSLIST_ENV === undefined) {
						delete process.env.BROWSERSLIST_ENV;
					} else {
						process.env.BROWSERSLIST_ENV = BROWSERSLIST_ENV;
					}
				}
			}
		);

		it("should be browserslist's defaults when nothing names any", () => {
			expect(getCompilerPlatform("web").browsers).toEqual(defaults);
			expect(getCompilerPlatform(false).browsers).toEqual(defaults);
			// Jest's environment, `test`, is not among those the config has.
			expect(
				getCompilerPlatform("web", path.join(fixtures, "environments")).browsers
			).toEqual(defaults);
		});

		it("should stay lazy with PlatformPlugin, which may set them", () => {
			const platform = getCompilerPlatform("web", undefined, { node: true });

			expect(platform.node).toBe(true);
			expect(
				typeof (
					/** @type {PropertyDescriptor} */
					(Object.getOwnPropertyDescriptor(platform, "browsers")).get
				)
			).toBe("function");
			expect(
				getCompilerPlatform("web", undefined, { browsers: ["ie 11"] }).browsers
			).toEqual(["ie 11"]);
		});
	});
});
