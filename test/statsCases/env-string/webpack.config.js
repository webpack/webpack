"use strict";

/** @import { StatsOptions, StatsCompilation, WebpackPluginFunction, Configuration } from "../../../" */

/** @typedef {StatsCompilation["env"]} StatsEnv the `--env` value the stats print */
/** @typedef {StatsOptions & { _env?: StatsEnv }} StatsOptionsWithEnv */

/**
 * Sets `_env`, the CLI's `--env` value, once the options are validated, as the
 * schema rejects it.
 * @param {StatsEnv} env value of `--env`
 * @returns {WebpackPluginFunction} plugin
 */
const setEnv = (env) => (compiler) => {
	/** @type {StatsOptionsWithEnv} */ (compiler.options.stats)._env = env;
};

/** @type {Configuration[]} */
module.exports = [
	{
		name: "string",
		mode: "production",
		entry: "./index",
		output: { filename: "string.js" },
		stats: { all: false, env: true },
		plugins: [setEnv("production")]
	},
	{
		name: "object",
		mode: "production",
		entry: "./index",
		output: { filename: "object.js" },
		stats: { all: false, env: true },
		plugins: [setEnv({ prod: ["foo", "bar"], baz: true })]
	}
];
