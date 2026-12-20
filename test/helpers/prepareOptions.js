"use strict";

/** @import { Configuration, MultiConfiguration } from "../../" */
/** @typedef {Configuration | Configuration[]} Config */
/** @typedef {{ testPath?: string, srcPath?: string, env?: CliEnv }} Argv */
/** @typedef {Record<string, string | boolean>} CliEnv the `--env` values webpack-cli passes, strings or `true` */
/** @typedef {(env: CliEnv | undefined, argv: Argv) => Config | Promise<Config>} ConfigFn */
/** @typedef {Config | ConfigFn | ConfigFn[]} ConfigOrFn */
/** @typedef {ConfigOrFn | Promise<ConfigOrFn> | { default: ConfigOrFn | Promise<ConfigOrFn> }} ConfigModule */

/**
 * @template T
 * @param {T | Promise<T>} value value
 * @returns {value is Promise<T>} true when thenable
 */
const isPromise = (value) =>
	Boolean(value) &&
	typeof (/** @type {Promise<T>} */ (value).then) === "function";

/**
 * @param {ConfigModule} options exported config value
 * @returns {ConfigOrFn | Promise<ConfigOrFn>} unwrapped config value
 */
const handleExport = (options) => {
	if (
		typeof options === "object" &&
		options !== null &&
		"default" in options &&
		options.default !== undefined
	) {
		return options.default;
	}
	return /** @type {ConfigOrFn | Promise<ConfigOrFn>} */ (options);
};

/**
 * @param {Configuration | ConfigFn} options config or config factory
 * @param {Argv} argv argv
 * @returns {Config | Promise<Config>} config
 */
const handleFunction = (options, argv) =>
	typeof options === "function" ? options(argv.env, argv) : options;

/**
 * Stays synchronous for synchronous configs so callers that don't await keep working.
 * @param {ConfigModule} options exported config value
 * @param {Argv=} argv argv
 * @returns {Config | Promise<Config>} config
 */
const prepareOptions = (options, argv = {}) => {
	const unwrapped = handleExport(options);

	if (isPromise(unwrapped)) {
		return unwrapped.then((options) => prepareOptions(options, argv));
	}

	if (Array.isArray(unwrapped)) {
		const items = unwrapped.map((_options) => handleFunction(_options, argv));
		const { parallelism, plugins } = /** @type {MultiConfiguration} */ (
			unwrapped
		);
		/**
		 * @param {Configuration[]} configs the prepared children
		 * @returns {Configuration[]} them, with the array's own `parallelism` and `plugins`
		 */
		const withMultiOptions = (configs) =>
			Object.assign(
				configs,
				parallelism === undefined ? {} : { parallelism },
				plugins === undefined ? {} : { plugins }
			);
		return items.some((item) => isPromise(item))
			? Promise.all(/** @type {Promise<Configuration>[]} */ (items)).then(
					withMultiOptions
				)
			: withMultiOptions(/** @type {Configuration[]} */ (items));
	}

	return handleFunction(unwrapped, argv);
};

module.exports = prepareOptions;
