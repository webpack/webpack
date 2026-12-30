/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// cspell:ignore IDNA virama

/**
 * The host of a URL: a domain, an address or an opaque one, as the URL
 * standard reads and writes it. Domains are mapped by lower case and NFKC,
 * without the tables of IDNA for the characters those leave out.
 */

const FORBIDDEN = /[\0\t\n\r #/:<>?@[\\\]^|]/;
const FORBIDDEN_IN_DOMAIN = /[\0-\u0020"#%/:<>?@[\\\]^`{|}\u007F]/;

/**
 * Punycode's next bias.
 * @param {number} delta the last delta
 * @param {number} count how many points there are now
 * @param {boolean} isFirst whether it was the first
 * @returns {number} it
 */
const adapt = (delta, count, isFirst) => {
	let rest = isFirst ? Math.floor(delta / 700) : delta >> 1;
	rest += Math.floor(rest / count);
	let k = 0;
	for (; rest > 455; k += 36) rest = Math.floor(rest / 35);
	return k + Math.floor((36 * rest) / (rest + 38));
};

const digitText = (/** @type {number} */ digit) =>
	String.fromCharCode(digit < 26 ? digit + 97 : digit + 22);

/**
 * @param {string} label a part of a domain
 * @returns {string} it in Punycode, without `xn--`
 */
const encodeLabel = (label) => {
	const points = Array.from(label, (character) => character.codePointAt(0));
	let result = points
		.filter((point) => point < 128)
		.map((point) => String.fromCharCode(point))
		.join("");
	const basic = result.length;
	let handled = basic;
	if (basic > 0) result += "-";
	let next = 128;
	let delta = 0;
	let bias = 72;
	while (handled < points.length) {
		let least = Infinity;
		for (const point of points) {
			if (point >= next && point < least) least = point;
		}
		delta += (least - next) * (handled + 1);
		next = least;
		for (const point of points) {
			if (point < next) delta++;
			if (point !== next) continue;
			let rest = delta;
			for (let k = 36; ; k += 36) {
				const limit = k <= bias ? 1 : k >= bias + 26 ? 26 : k - bias;
				if (rest < limit) break;
				result += digitText(limit + ((rest - limit) % (36 - limit)));
				rest = Math.floor((rest - limit) / (36 - limit));
			}
			result += digitText(rest);
			bias = adapt(delta, handled + 1, handled === basic);
			delta = 0;
			handled++;
		}
		delta++;
		next++;
	}
	return result;
};

/**
 * @param {string} text Punycode, without `xn--`
 * @returns {string | null} what it stands for, `null` when it is none
 */
const decodeLabel = (text) => {
	const at = text.lastIndexOf("-");
	const points = Array.from(at > 0 ? text.slice(0, at) : "", (unit) =>
		unit.charCodeAt(0)
	);
	let next = 128;
	let place = 0;
	let bias = 72;
	for (let i = at > 0 ? at + 1 : 0; i < text.length;) {
		const before = place;
		let weight = 1;
		for (let k = 36; ; k += 36) {
			if (i >= text.length) return null;
			const unit = text.charCodeAt(i++) | 32;
			const digit =
				unit >= 97 && unit <= 122
					? unit - 97
					: unit >= 48 && unit <= 57
						? unit - 22
						: -1;
			if (digit === -1) return null;
			place += digit * weight;
			const limit = k <= bias ? 1 : k >= bias + 26 ? 26 : k - bias;
			if (digit < limit) break;
			weight *= 36 - limit;
		}
		const count = points.length + 1;
		bias = adapt(place - before, count, before === 0);
		next += Math.floor(place / count);
		place %= count;
		if (next > 0x10ffff) return null;
		points.splice(place++, 0, next);
	}
	return String.fromCodePoint(...points);
};

/**
 * @param {string} domain a domain
 * @returns {string | null} it in ASCII, `null` when it is none
 */
const domainToAscii = (domain) => {
	const mapped = domain
		.replace(/\u034F|[\u00AD\u200B\u2060\uFEFF]|[\uFE00-\uFE0F]/g, "")
		.normalize("NFKC")
		.toLowerCase()
		.normalize("NFKC")
		.replace(/[\u3002\uFF0E\uFF61]/g, ".");
	const labels = mapped.split(".").map((label) => {
		// A joiner only follows the virama of an Indic script.
		if (
			/(?<![\u094D\u09CD\u0A4D\u0ACD\u0B4D\u0BCD\u0C4D\u0CCD\u0D4D\u0DCA])[\u200C\u200D]/.test(
				label
			)
		) {
			return null;
		}
		if (label.startsWith("xn--")) {
			const decoded = decodeLabel(label.slice(4));
			return decoded === null || decoded === "" || !/[^\0-\u007F]/.test(decoded)
				? null
				: label;
		}
		return /[^\0-\u007F]/.test(label) ? `xn--${encodeLabel(label)}` : label;
	});
	return labels.includes(null) ? null : labels.join(".");
};

/**
 * @param {string} domain a domain in ASCII
 * @returns {string} it with its Punycode read
 */
const domainToUnicode = (domain) =>
	domain
		.split(".")
		.map((label) =>
			label.startsWith("xn--") ? decodeLabel(label.slice(4)) || label : label
		)
		.join(".");

/**
 * @param {string} text a part of an address
 * @returns {number} it, `NaN` when it is no number
 */
const numberOf = (text) => {
	if (/^0[xX][\da-fA-F]*$/.test(text)) {
		return text.length === 2 ? 0 : Number.parseInt(text, 16);
	}
	if (/^0[0-7]+$/.test(text)) return Number.parseInt(text, 8);
	return /^\d+$/.test(text) && (text === "0" || text[0] !== "0")
		? Number(text)
		: Number.NaN;
};

/**
 * @param {string} host a host in ASCII
 * @returns {string | null | undefined} it as an address of version 4, `null` for a broken one, `undefined` when it is none
 */
const readAddress4 = (host) => {
	const parts = host.split(".");
	if (parts[parts.length - 1] === "" && parts.length > 1) parts.pop();
	const last = parts[parts.length - 1];
	if (!/^\d+$/.test(last) && Number.isNaN(numberOf(last))) return undefined;
	if (parts.length > 4) return null;
	const numbers = parts.map(numberOf);
	if (numbers.some((number) => Number.isNaN(number))) return null;
	const count = numbers.length;
	if (numbers.slice(0, -1).some((number) => number > 255)) return null;
	if (numbers[count - 1] >= 256 ** (5 - count)) return null;
	let address = numbers[count - 1];
	for (let i = 0; i < count - 1; i++) address += numbers[i] * 256 ** (3 - i);
	return [24, 16, 8, 0]
		.map((shift) => Math.floor(address / 2 ** shift) % 256)
		.join(".");
};

/**
 * @param {string} text what is between the brackets
 * @returns {string | null} it as an address of version 6 in its shortest form, `null` when it is none
 */
const readAddress6 = (text) => {
	const halves = text.split("::");
	if (halves.length > 2) return null;
	const read = (/** @type {string} */ half, /** @type {boolean} */ isLast) => {
		if (half === "") return [];
		/** @type {number[]} */
		const pieces = [];
		const parts = half.split(":");
		for (const [i, part] of parts.entries()) {
			if (isLast && i === parts.length - 1 && part.includes(".")) {
				const numbers = part.split(".");
				if (
					numbers.length !== 4 ||
					numbers.some(
						(item) => !(/^(?:0|[1-9]\d{0,2})$/.test(item) && Number(item) < 256)
					)
				) {
					return null;
				}
				const [a, b, c, d] = numbers.map(Number);
				pieces.push(a * 256 + b, c * 256 + d);
			} else {
				if (!/^[\da-fA-F]{1,4}$/.test(part)) return null;
				pieces.push(Number.parseInt(part, 16));
			}
		}
		return pieces;
	};
	const first = read(halves[0], halves.length === 1);
	const second = halves.length === 2 ? read(halves[1], true) : [];
	if (first === null || second === null) return null;
	const missing = 8 - first.length - second.length;
	if (halves.length === 2 ? missing < 1 : missing !== 0) return null;
	const pieces = [
		...first,
		...Array.from({ length: missing }, () => 0),
		...second
	];
	// The first of the longest runs of zeros is left out.
	let from = -1;
	let longest = 1;
	for (let i = 0; i < 8; i++) {
		let end = i;
		while (end < 8 && pieces[end] === 0) end++;
		if (end - i > longest) {
			longest = end - i;
			from = i;
		}
		if (end > i) i = end;
	}
	const write = (/** @type {number[]} */ items) =>
		items.map((piece) => piece.toString(16)).join(":");
	return from === -1
		? write(pieces)
		: `${write(pieces.slice(0, from))}::${write(pieces.slice(from + longest))}`;
};

/**
 * @param {string} text a host as it is written
 * @param {boolean} isSpecial whether its scheme names machines, as `http` does
 * @param {(text: string) => string} decode undoes its percent signs
 * @param {(text: string) => string} encode escapes what an opaque host must
 * @returns {string | null} it as a URL shows it, `null` when it is none
 */
const readHost = (text, isSpecial, decode, encode) => {
	if (text[0] === "[") {
		if (text[text.length - 1] !== "]") return null;
		const address = readAddress6(text.slice(1, -1));
		return address === null ? null : `[${address}]`;
	}
	if (!isSpecial) return FORBIDDEN.test(text) ? null : encode(text);
	const domain = domainToAscii(decode(text));
	if (domain === null || domain === "" || FORBIDDEN_IN_DOMAIN.test(domain)) {
		return null;
	}
	const address = readAddress4(domain);
	return address === undefined ? domain : address;
};

module.exports = { domainToAscii, domainToUnicode, readHost };
