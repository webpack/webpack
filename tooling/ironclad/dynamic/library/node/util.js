/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `util`, but for what reports on the system and parses arguments.
 */

const { TextDecoder, TextEncoder } = require("./encoding");
const { isDeepStrictEqual } = require("./equals");
const {
	checkFunction,
	checkString,
	makeError,
	wrongType
} = require("./errors");
const { COLORS, format, formatWithOptions, inspect } = require("./inspect");
const types = require("./types");

const PROMISIFY = Symbol.for("nodejs.util.promisify.custom");

/**
 * @param {Function} original a function whose last argument is a callback
 * @returns {Function} one that returns a promise
 */
const promisify = (original) => {
	checkFunction(original, "original");
	const custom = original[PROMISIFY];
	if (custom !== undefined) {
		checkFunction(custom, "util.promisify.custom");
		return Object.defineProperty(custom, PROMISIFY, {
			value: custom,
			enumerable: false,
			writable: false,
			configurable: true
		});
	}
	/**
	 * @param {...unknown} args what the original is given
	 * @returns {Promise<unknown>} what it gives its callback
	 */
	const promised = function (...args) {
		return new Promise((resolve, reject) => {
			original.call(this, ...args, (error, value) => {
				if (error) reject(error);
				else resolve(value);
			});
		});
	};
	Object.setPrototypeOf(promised, Object.getPrototypeOf(original));
	Object.defineProperty(promised, PROMISIFY, {
		value: promised,
		enumerable: false,
		writable: false,
		configurable: true
	});
	return Object.defineProperties(
		promised,
		Object.getOwnPropertyDescriptors(original)
	);
};
promisify.custom = PROMISIFY;

/**
 * @param {Function} original a function that returns a promise
 * @returns {Function} one whose last argument is a callback
 */
const callbackify = (original) => {
	checkFunction(original, "original");
	/**
	 * @param {...unknown} args what the original is given, and the callback
	 * @returns {void}
	 */
	const called = function (...args) {
		const callback = args.pop();
		checkFunction(callback, "last argument");
		Reflect.apply(original, this, args).then(
			(value) => {
				require("./process").nextTick(callback, null, value);
			},
			(err) => {
				let error = err;
				if (!error) {
					error = makeError(
						Error,
						"ERR_FALSY_VALUE_REJECTION",
						"Promise was rejected with falsy value"
					);
					error.reason = err;
				}
				require("./process").nextTick(callback, error);
			}
		);
	};
	const properties = Object.getOwnPropertyDescriptors(original);
	if (typeof properties.length.value === "number") properties.length.value++;
	if (typeof properties.name.value === "string") {
		properties.name.value += "Callbackified";
	}
	return Object.defineProperties(called, properties);
};

/**
 * @param {Function} constructor a class
 * @param {Function} parent the class it extends
 * @returns {void}
 */
const inherits = (constructor, parent) => {
	if (constructor === undefined || constructor === null) {
		throw wrongType("ctor", "function", constructor);
	}
	if (parent === undefined || parent === null) {
		throw wrongType("superCtor", "function", parent);
	}
	if (parent.prototype === undefined) {
		throw wrongType("superCtor.prototype", "object", parent.prototype);
	}
	Object.defineProperty(constructor, "super_", {
		value: parent,
		writable: true,
		configurable: true
	});
	Object.setPrototypeOf(constructor.prototype, parent.prototype);
};

/** @type {Set<string>} */
const warned = new Set();

/**
 * @param {Function} original a function or a class
 * @param {string} message what is said the first time it is called
 * @param {string=} code the warning's code
 * @returns {Function} it, saying so
 */
const deprecate = (original, message, code) => {
	let isWarned = false;
	/**
	 * @param {...unknown} args what the original is given
	 * @returns {unknown} what it returns
	 */
	const deprecated = function (...args) {
		if (!isWarned) {
			isWarned = true;
			if (code === undefined || !warned.has(code)) {
				if (code !== undefined) warned.add(code);
				require("./process").emitWarning(message, "DeprecationWarning", code);
			}
		}
		return new.target
			? Reflect.construct(original, args, new.target)
			: Reflect.apply(original, this, args);
	};
	Object.setPrototypeOf(deprecated, original);
	if (original.prototype) deprecated.prototype = original.prototype;
	return deprecated;
};

/**
 * @param {string} section what is logged
 * @returns {Function} writes to the standard error when `NODE_DEBUG` names the section
 */
const debuglog = (section) => {
	const { env, pid, stderr } = require("./process");

	const pattern = (env.NODE_DEBUG || "")
		.replace(/[|\\{}()[\]^$+?.]/g, "\\$&")
		.replace(/\*/g, ".*")
		.replace(/,/g, "$|^");
	const isEnabled =
		pattern !== "" && new RegExp(`^${pattern}$`, "i").test(section);
	const log = (/** @type {unknown[]} */ ...args) => {
		if (!isEnabled) return;
		stderr.write(`${section.toUpperCase()} ${pid}: ${format(...args)}\n`);
	};
	log.enabled = isEnabled;
	return log;
};

/**
 * @param {string | string[]} style one of `inspect.colors`, or several
 * @param {string} text a text
 * @param {{ validateStream?: boolean, stream?: { isTTY?: boolean } }=} options which output it is for
 * @returns {string} it in that style, or as it is when that is no terminal
 */
const styleText = (style, text, options = {}) => {
	checkString(text, "text");
	const { validateStream = true, stream = require("./process").stdout } =
		options;
	const isStyled = !validateStream || !!stream.isTTY;
	let result = text;
	for (const name of (Array.isArray(style) ? style : [style]).reverse()) {
		const color = COLORS[name];
		if (color === undefined) {
			throw makeError(
				TypeError,
				"ERR_INVALID_ARG_VALUE",
				`The argument 'format' must be one of: ${Object.keys(COLORS)
					.map((item) => `'${item}'`)
					.join(", ")}. Received ${inspect(name)}`
			);
		}
		result = `\u001B[${color[0]}m${result}\u001B[${color[1]}m`;
	}
	return isStyled ? result : text;
};

module.exports = {
	TextDecoder,
	TextEncoder,
	_extend: (/** @type {object} */ target, /** @type {unknown} */ source) =>
		source === null || typeof source !== "object"
			? target
			: Object.assign(target, source),
	callbackify,
	debug: debuglog,
	debuglog,
	deprecate,
	format,
	formatWithOptions,
	inherits,
	inspect,
	isArray: Array.isArray,
	isDeepStrictEqual,
	promisify,
	stripVTControlCharacters: (/** @type {string} */ text) => {
		checkString(text, "str");
		return text.replace(
			// Control sequences, then the commands a bell or `ESC \` ends.
			// eslint-disable-next-line no-control-regex
			/(?:\u001B\[|\u009B)[0-?]*[ -/]*[@-~]|\u001B\][^\u0007\u001B]*(?:\u0007|\u001B\\)/g,
			""
		);
	},
	styleText,
	toUSVString: (/** @type {unknown} */ text) => `${text}`.toWellFormed(),
	types
};
