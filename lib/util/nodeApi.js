/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Whether the running JavaScript runtime provides the Node.js API: Node.js, Bun, Deno or Electron.
 * Reads `process.versions.node`, so a `process` stub a bundler injects into browser code doesn't count.
 * @type {boolean}
 */
const HAS_NODE_API =
	typeof process !== "undefined" &&
	typeof process.versions === "object" &&
	process.versions !== null &&
	typeof process.versions.node === "string";

/**
 * Loads a Node.js built-in module through `process.getBuiltinModule()`, else through `load`.
 * `load` holds the static `require()`, so a bundler still sees it and a bundle for the universal target may read it as `false`.
 * @template T
 * @param {string} id built-in module name, without the `node:` prefix
 * @param {() => T} load loads the module on a Node.js without `process.getBuiltinModule()`
 * @returns {T | undefined} the module, or `undefined` without the Node.js API
 */
const getNodeBuiltin = (id, load) => {
	if (!HAS_NODE_API) return undefined;
	// TODO in the next major release: drop `load` once the minimum Node.js version has process.getBuiltinModule()
	// eslint-disable-next-line n/no-unsupported-features/node-builtins
	if (typeof process.getBuiltinModule === "function") {
		return /** @type {T} */ (
			// eslint-disable-next-line n/no-unsupported-features/node-builtins
			process.getBuiltinModule(`node:${id}`)
		);
	}
	return load();
};

/** @typedef {typeof import("util").TextDecoder} TextDecoderClass */

/**
 * The `TextDecoder` class: the global one of browsers and Node.js 11+, else the one of `util`.
 * @type {TextDecoderClass}
 */
const TextDecoderClass =
	// TODO in the next major release: use the global TextDecoder once the minimum Node.js version has it
	// eslint-disable-next-line n/no-unsupported-features/node-builtins
	typeof TextDecoder === "function"
		? // eslint-disable-next-line n/no-unsupported-features/node-builtins
			TextDecoder
		: /** @type {typeof import("util")} */ (
				getNodeBuiltin("util", () => require("util"))
			).TextDecoder;

/** @type {typeof import("util") | false | undefined | null} */
let formatUtil = null;

/**
 * Prints a number as `util.format()` does, keeping the sign of `-0`.
 * @param {number} number number to print
 * @returns {string} printed number
 */
const formatNumber = (number) => (Object.is(number, -0) ? "-0" : `${number}`);

/**
 * Prints a value as `util.format()` does for a primitive; an error prints its stack, another object its string form.
 * @param {EXPECTED_ANY} value any value, as `console.log()` takes
 * @returns {string} printed value
 */
const formatValue = (value) => {
	switch (typeof value) {
		case "bigint":
			return `${value}n`;
		case "number":
			return formatNumber(value);
		case "object":
			if (value === null) return "null";
			if (value instanceof Error && value.stack) return value.stack;
			try {
				return String(value);
			} catch (_err) {
				return Object.prototype.toString.call(value);
			}
		default:
			return String(value);
	}
};

/**
 * Prints the value of one `util.format()` placeholder.
 * @param {string} type placeholder character after `%`
 * @param {EXPECTED_ANY} value any value, as `console.log()` takes
 * @returns {string | undefined} printed value, `undefined` when `type` is no placeholder
 */
const formatPlaceholder = (type, value) => {
	switch (type) {
		case "s":
			return formatValue(value);
		case "d":
		case "i":
			if (typeof value === "bigint") return `${value}n`;
			if (typeof value === "symbol") return "NaN";
			return formatNumber(
				type === "d"
					? Number(value)
					: // util.format() reads "0x10" as 16, so no radix
						// eslint-disable-next-line radix
						Number.parseInt(value)
			);
		case "f":
			return typeof value === "symbol"
				? "NaN"
				: formatNumber(Number.parseFloat(value));
		case "o":
		case "O":
			if (
				typeof value !== "string" &&
				(typeof value !== "object" || value === null)
			) {
				return formatValue(value);
			}
		// falls through
		case "j":
			try {
				return `${JSON.stringify(value)}`;
			} catch (err) {
				// WHY: engines word the error differently: V8 "circular", SpiderMonkey "cyclic"
				if (/circular|cyclic/i.test(/** @type {Error} */ (err).message)) {
					return "[Circular]";
				}
				throw err;
			}
		case "c":
			return "";
	}
};

/**
 * Formats a `printf`-like message as `console.log()` does.
 * Uses `util.format()` with the Node.js API; elsewhere replaces `%s`, `%d`, `%i`, `%f`, `%j`, `%o`, `%O`, `%c` and `%%`, then appends the remaining arguments.
 * @param {EXPECTED_ANY} first format string, or the first value to print: any value, as `console.log()` takes
 * @param {...EXPECTED_ANY} rest values for the placeholders, then values to append: any values, as `console.log()` takes
 * @returns {string} formatted message
 */
const format = (first, ...rest) => {
	if (formatUtil === null) {
		formatUtil = getNodeBuiltin("util", () => require("util"));
	}
	if (formatUtil) return formatUtil.format(first, ...rest);
	if (typeof first === "string" && rest.length === 0) return first;
	let message = typeof first === "string" ? "" : formatValue(first);
	let index = 0;
	if (typeof first === "string") {
		let start = 0;
		let percent = first.indexOf("%");
		while (percent !== -1) {
			const type = first.charAt(percent + 1);
			const replacement =
				type === "%"
					? "%"
					: index < rest.length
						? formatPlaceholder(type, rest[index])
						: undefined;
			if (replacement === undefined) {
				percent = first.indexOf("%", percent + 1);
				continue;
			}
			if (type !== "%") index++;
			message += first.slice(start, percent) + replacement;
			start = percent + 2;
			percent = first.indexOf("%", start);
		}
		message += start === 0 ? first : first.slice(start);
	}
	for (; index < rest.length; index++) {
		message += ` ${formatValue(rest[index])}`;
	}
	return message;
};

/**
 * Calls `callback` once the current operation completes, before any I/O.
 * Uses `process.nextTick()` with the Node.js API, read at call time so later patches of it apply; elsewhere a microtask.
 * @type {(callback: () => void) => void}
 */
const nextTick = HAS_NODE_API
	? (callback) => process.nextTick(callback)
	: // eslint-disable-next-line n/no-unsupported-features/node-builtins
		typeof queueMicrotask === "function"
		? // eslint-disable-next-line n/no-unsupported-features/node-builtins
			(callback) => queueMicrotask(callback)
		: (callback) => {
				Promise.resolve().then(callback);
			};

/** @typedef {[number, number]} HighResolutionTime seconds and nanoseconds */

/**
 * Reads a high-resolution time as `process.hrtime()` does, or the time elapsed since `previous`.
 * Uses `process.hrtime()` with the Node.js API; elsewhere `performance.now()`, else `Date.now()`.
 * @type {(previous?: HighResolutionTime) => HighResolutionTime}
 */
const hrtime = HAS_NODE_API
	? (previous) => process.hrtime(previous)
	: (previous) => {
			const milliseconds =
				// eslint-disable-next-line n/no-unsupported-features/node-builtins
				typeof performance !== "undefined" ? performance.now() : Date.now();
			let seconds = Math.floor(milliseconds / 1000);
			let nanoseconds = Math.round((milliseconds - seconds * 1000) * 1e6);
			if (nanoseconds === 1e9) {
				seconds++;
				nanoseconds = 0;
			}
			if (previous) {
				seconds -= previous[0];
				nanoseconds -= previous[1];
				if (nanoseconds < 0) {
					seconds--;
					nanoseconds += 1e9;
				}
			}
			return [seconds, nanoseconds];
		};

/** @type {NodeJS.ProcessEnv} */
const EMPTY_ENV = Object.freeze({});

/**
 * Returns the environment variables: `process.env` with the Node.js API, else an empty object.
 * Read at call time, so a reassigned `process.env` applies.
 * @returns {NodeJS.ProcessEnv} environment variables
 */
const getEnv = () => (HAS_NODE_API ? process.env : EMPTY_ENV);

/** @typedef {typeof import("path")} PlatformPath */
/** @typedef {Pick<PlatformPath, "basename" | "delimiter" | "dirname" | "extname" | "isAbsolute" | "join" | "normalize" | "relative" | "resolve" | "sep">} PathFunctions */
/** @typedef {PathFunctions & { posix: PathFunctions, win32: Pick<PlatformPath, "relative"> }} PathApi */

/**
 * The `path` functions webpack uses: those of Node.js, else a POSIX implementation that resolves from `/`.
 * @type {PathApi}
 */
const path =
	getNodeBuiltin("path", () => require("path")) || require("./posixPath").path;

/** @type {typeof import("url") | false | undefined} */
const url = getNodeBuiltin("url", () => require("url"));

/**
 * Converts a path to a `file:` URL: `url.pathToFileURL()` of Node.js, else a POSIX implementation.
 * @type {(filePath: string) => URL}
 */
const pathToFileURL = url
	? url.pathToFileURL
	: require("./posixPath").pathToFileURL;

/**
 * Converts a `file:` URL to a path: `url.fileURLToPath()` of Node.js, else a POSIX implementation.
 * @type {(fileUrl: string | URL) => string}
 */
const fileURLToPath = url
	? url.fileURLToPath
	: require("./posixPath").fileURLToPath;

module.exports.HAS_NODE_API = HAS_NODE_API;
module.exports.TextDecoder = TextDecoderClass;
module.exports.fileURLToPath = fileURLToPath;
module.exports.format = format;
module.exports.getEnv = getEnv;
module.exports.getNodeBuiltin = getNodeBuiltin;
module.exports.hrtime = hrtime;
module.exports.nextTick = nextTick;
module.exports.path = path;
module.exports.pathToFileURL = pathToFileURL;
