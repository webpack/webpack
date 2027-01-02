"use strict";

/** @import { Configuration } from "../../../../" */

/** @typedef {NonNullable<NonNullable<Configuration["output"]>["cssChunkFilename"]>} CssChunkFilename */

/**
 * @param {number} i the index of the configuration
 * @param {CssChunkFilename} cssChunkFilename names the lazy stylesheet
 * @returns {Configuration} the configuration
 */
const build = (i, cssChunkFilename) => ({
	target: "web",
	mode: "development",
	devtool: false,
	experiments: { css: true },
	output: { chunkFilename: `[name]${i}.js`, cssChunkFilename }
});

/** @type {Configuration[]} */
module.exports = [
	build(0, ({ hash }) => `hash.${hash}.css`),
	build(1, () => "template.[fullhash].css")
];
