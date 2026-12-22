"use strict";

const path = require("path");
const MinimizerPlugin = require("minimizer-webpack-plugin");
const webpack = require("../..");

/** @typedef {import("terser").MinifyOptions} TerserMinifyOptions */
/** @typedef {import("minimizer-webpack-plugin").Minify<TerserMinifyOptions>} Minify */
/** @typedef {import("minimizer-webpack-plugin").MinimizerImplementation<TerserMinifyOptions>} MinimizerImplementation */
/** @typedef {import("minimizer-webpack-plugin").MinimizerDescriptor<TerserMinifyOptions>} MinimizerDescriptor */
/** @typedef {{ minify?: Minify }} RawOptions */

// `rawOptions` is private; TypeScript lets an element access read it.
const RAW_OPTIONS = "rawOptions";

describe("default minimizers", () => {
	/**
	 * @param {import("../..").Configuration} config configuration
	 * @returns {(MinimizerImplementation | MinimizerDescriptor | undefined)[]} the minify implementations the default minimizer gets
	 */
	const getImplementations = (config) => {
		const originalApply = MinimizerPlugin.prototype.apply;
		/** @type {RawOptions | undefined} */
		let rawOptions;
		/**
		 * @this {MinimizerPlugin}
		 * @returns {void}
		 */
		MinimizerPlugin.prototype.apply = function () {
			rawOptions = this[RAW_OPTIONS];
		};
		try {
			webpack({
				...config,
				mode: "production",
				entry: path.resolve(__dirname, "../../package.json")
			});
		} finally {
			MinimizerPlugin.prototype.apply = originalApply;
		}
		const { minify } = /** @type {RawOptions} */ (rawOptions);
		return Array.isArray(minify) ? minify : [minify];
	};

	// Loaded by path, a minifier becomes a child of the plugin's module, and its
	// `require("webpack")` brings every module webpack loaded with it.
	it("passes every minifier as a function, never a module path", () => {
		const implementations = getImplementations({
			experiments: { css: true, html: true }
		});
		expect(implementations).toContain(
			require("../../lib/javascript/js-minify")
		);
		expect(implementations).toContain(require("../../lib/css/css-minify"));
		expect(implementations).toContain(require("../../lib/html/html-minify"));
		for (const implementation of implementations) {
			expect(typeof implementation).toBe("function");
		}
	});

	it("exposes the default JavaScript minifier as `webpack.javascript.jsMinify`", () => {
		expect(require("../../").javascript.jsMinify).toBe(
			require("../../lib/javascript/js-minify")
		);
	});

	it("passes webpack's own JavaScript minifier as a function by default", () => {
		expect(getImplementations({})).toContain(
			require("../../lib/javascript/js-minify")
		);
	});
});
