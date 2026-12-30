/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `querystring`.
 */

const { Buffer } = require("./buffer");

const PLAIN = /^[A-Za-z0-9\-_.!~*'()]*$/;

/**
 * @param {string} text a text
 * @returns {string} it with each byte that means something in a query written as `%XX`
 */
const escape = (text) => {
	const own =
		typeof text === "string" || typeof text === "object" ? text : `${text}`;
	if (PLAIN.test(own)) return own;
	if (!own.isWellFormed()) {
		const error = new URIError("URI malformed");
		error.code = "ERR_INVALID_URI";
		throw error;
	}
	return encodeURIComponent(own);
};

const HEX = /^[0-9A-Fa-f]{2}$/;

/**
 * @param {string} text a text
 * @returns {Buffer} its bytes, one for each `%XX`
 */
const unescapeBuffer = (text) => {
	const bytes = [];
	for (let i = 0; i < text.length; i++) {
		const digits = text[i] === "%" ? text.slice(i + 1, i + 3) : "";
		if (HEX.test(digits)) {
			bytes.push(Number.parseInt(digits, 16));
			i += 2;
		} else {
			bytes.push(text.charCodeAt(i) & 255);
		}
	}
	return Buffer.from(bytes);
};

const unescape = (/** @type {string} */ text) => {
	try {
		return decodeURIComponent(text);
	} catch (_err) {
		return unescapeBuffer(text).toString();
	}
};

const textOf = (/** @type {unknown} */ value) => {
	if (typeof value === "string") return value;
	if (typeof value === "number") {
		return Number.isFinite(value) ? `${value}` : "";
	}
	if (typeof value === "bigint" || typeof value === "boolean") {
		return `${value}`;
	}
	return "";
};

const querystring = {
	unescapeBuffer,
	unescape,
	escape,
	stringify(object, separator, equals, options) {
		const between = separator || "&";
		const is = equals || "=";
		const encode =
			options && typeof options.encodeURIComponent === "function"
				? options.encodeURIComponent
				: querystring.escape;
		if (object === null || typeof object !== "object") return "";
		const parts = [];
		for (const name of Object.keys(object)) {
			const value = object[name];
			const start = `${encode(name)}${is}`;
			for (const item of Array.isArray(value) ? value : [value]) {
				parts.push(`${start}${encode(textOf(item))}`);
			}
		}
		return parts.join(between);
	},
	parse(text, separator, equals, options) {
		const result = Object.create(null);
		if (typeof text !== "string" || text.length === 0) return result;
		const { decodeURIComponent: own, maxKeys = 1000 } = options || {};
		const decode = (/** @type {string} */ part) => {
			const plain = part.replace(/\+/g, " ");
			if (own === undefined && !plain.includes("%")) return plain;
			try {
				return (own || querystring.unescape)(plain);
			} catch (_err) {
				return querystring.unescape(plain);
			}
		};
		const is = `${equals || "="}`;
		let count = 0;
		for (const part of text.split(`${separator || "&"}`)) {
			if (part === "") continue;
			if (maxKeys > 0 && ++count > maxKeys) break;
			const at = part.indexOf(is);
			const name = decode(at === -1 ? part : part.slice(0, at));
			const value = at === -1 ? "" : decode(part.slice(at + is.length));
			if (!(name in result)) result[name] = value;
			else if (Array.isArray(result[name])) result[name].push(value);
			else result[name] = [result[name], value];
		}
		return result;
	}
};
querystring.encode = querystring.stringify;
querystring.decode = querystring.parse;

module.exports = querystring;
