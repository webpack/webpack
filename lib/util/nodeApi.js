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
	let index = 0;
	const message =
		typeof first === "string"
			? // cspell:disable-next-line
				first.replace(/%([sdifjoOc%])/g, (match, type) => {
					if (type === "%") return "%";
					if (index >= rest.length) return match;
					const value = rest[index++];
					switch (type) {
						case "d":
							return `${Number(value)}`;
						case "i":
							return `${Number.parseInt(String(value), 10)}`;
						case "f":
							return `${Number.parseFloat(String(value))}`;
						case "j":
						case "o":
						case "O":
							try {
								return `${JSON.stringify(value)}`;
							} catch (_err) {
								return "[Circular]";
							}
						case "c":
							return "";
						default:
							return String(value);
					}
				})
			: String(first);
	return [message, ...rest.slice(index).map(String)].join(" ");
};

module.exports.HAS_NODE_API = HAS_NODE_API;
module.exports.TextDecoder = TextDecoderClass;
module.exports.format = format;
module.exports.getNodeBuiltin = getNodeBuiltin;
