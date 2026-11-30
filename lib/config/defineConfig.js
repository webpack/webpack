/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * @import {
 * 	WebpackOptions as Configuration
 * } from "../../declarations/WebpackOptions.js"
 */
/**
 * @import {
 * 	MultiWebpackOptions as MultiConfiguration
 * } from "../MultiCompiler.js"
 */

/**
 * @template T
 * @typedef {T | Promise<T>} MaybePromise
 */

/**
 * A value `--env` sets: `--env name` is `true`, `--env name=value` the string,
 * `--env name=` `undefined`, and `--env a.b=value` nests an object under `a`.
 * @typedef {string | boolean | undefined | { [key: string]: ConfigurationEnvValue }} ConfigurationEnvValue
 */

/**
 * The first argument of a function style configuration: the values webpack-cli
 * sets by the command it runs (`WEBPACK_BUNDLE` and `WEBPACK_BUILD` for
 * `webpack bundle`/`build`, `WEBPACK_WATCH` for `watch` and `--watch`,
 * `WEBPACK_SERVE` for `serve`) and the `--env` ones.
 * A configuration types its own `--env` names by declaration merging: `declare module "webpack" { interface ConfigurationEnv { production?: boolean } }`.
 * @augmentable
 * @typedef {{
 * WEBPACK_BUNDLE?: boolean,
 * WEBPACK_BUILD?: boolean,
 * WEBPACK_WATCH?: boolean,
 * WEBPACK_SERVE?: boolean,
 * [key: string]: ConfigurationEnvValue,
 * }} ConfigurationEnv
 */

/**
 * A value of a CLI argument: a flag's value, or the list a repeated flag collects.
 * @typedef {string | number | boolean | RegExp | undefined | (string | number | boolean | RegExp)[] | ConfigurationEnv} ConfigurationArgvValue
 */

/**
 * The second argument of a function style configuration: every CLI argument
 * given by its camel-cased name, webpack's own flags included, with the
 * `env` the configuration is called with.
 * @typedef {{
 * env: ConfigurationEnv,
 * config?: string[],
 * configName?: string[],
 * configNodeEnv?: string,
 * extends?: string[],
 * merge?: boolean,
 * watch?: boolean,
 * watchOptionsStdin?: boolean,
 * failOnWarnings?: boolean,
 * progress?: boolean | "profile",
 * analyze?: boolean,
 * json?: boolean | string,
 * entry?: string | string[],
 * disableInterpret?: boolean,
 * [key: string]: ConfigurationArgvValue,
 * }} ConfigurationArgv
 */

/**
 * Function style configuration, called with the `--env` values and CLI arguments.
 * A configuration may name narrower types for them, as the arguments it expects.
 * @template [E=ConfigurationEnv]
 * @template [A=ConfigurationArgv]
 * @typedef {(env: E, argv: A) => MaybePromise<Configuration | MultiConfiguration>} ConfigurationFactory
 */

/** @typedef {MaybePromise<Configuration | MultiConfiguration | ConfigurationFactory | ConfigurationFactory[]>} DefineConfigInput */

/**
 * A type helper for a function style configuration, no-op at runtime: the
 * function's own `env` and `argv` types are kept, else they are webpack-cli's.
 * @template [E=ConfigurationEnv]
 * @template [A=ConfigurationArgv]
 * @overload
 * @param {ConfigurationFactory<E, A>} config webpack configuration
 * @returns {ConfigurationFactory<E, A>} the same configuration
 */
/**
 * A type helper for a list of function style configurations, no-op at runtime.
 * @template [E=ConfigurationEnv]
 * @template [A=ConfigurationArgv]
 * @overload
 * @param {ConfigurationFactory<E, A>[]} config webpack configuration
 * @returns {ConfigurationFactory<E, A>[]} the same configuration
 */
/**
 * A type helper for a promise of a function style configuration, no-op at runtime.
 * @template [E=ConfigurationEnv]
 * @template [A=ConfigurationArgv]
 * @overload
 * @param {Promise<ConfigurationFactory<E, A>>} config webpack configuration
 * @returns {Promise<ConfigurationFactory<E, A>>} the same configuration
 */
/**
 * A type helper for a promise of a list of function style configurations, no-op at runtime.
 * @template [E=ConfigurationEnv]
 * @template [A=ConfigurationArgv]
 * @overload
 * @param {Promise<ConfigurationFactory<E, A>[]>} config webpack configuration
 * @returns {Promise<ConfigurationFactory<E, A>[]>} the same configuration
 */
/**
 * A type helper for authoring configuration files, no-op at runtime.
 * @template {MaybePromise<Configuration | MultiConfiguration>} T
 * @overload
 * @param {T} config webpack configuration
 * @returns {T} the same configuration
 */
/**
 * @param {DefineConfigInput} config webpack configuration
 * @returns {DefineConfigInput} the same configuration
 */
const defineConfig = (config) => config;

module.exports = defineConfig;
