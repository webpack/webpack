/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The checksums of zlib and gzip.
 */

/** @type {Int32Array | undefined} */
let table;

/**
 * @returns {Int32Array} what each byte does to a CRC-32
 */
const tableOf = () => {
	if (table === undefined) {
		table = new Int32Array(256);
		for (let i = 0; i < 256; i++) {
			let value = i;
			for (let bit = 0; bit < 8; bit++) {
				value = value & 1 ? (value >>> 1) ^ 0xedb88320 : value >>> 1;
			}
			table[i] = value;
		}
	}
	return table;
};

/**
 * @param {number} before the checksum of what came before, `0` for none
 * @param {Uint8Array} bytes some bytes
 * @param {number} start where they start
 * @param {number} end where they end
 * @returns {number} the CRC-32 of both
 */
const crc32 = (before, bytes, start, end) => {
	const values = tableOf();
	let sum = before ^ -1;
	for (let i = start; i < end; i++) {
		sum = (sum >>> 8) ^ values[(sum ^ bytes[i]) & 255];
	}
	return (sum ^ -1) >>> 0;
};

/**
 * @param {number} before the checksum of what came before, `1` for none
 * @param {Uint8Array} bytes some bytes
 * @param {number} start where they start
 * @param {number} end where they end
 * @returns {number} the Adler-32 of both
 */
const adler32 = (before, bytes, start, end) => {
	let low = before & 0xffff;
	let high = before >>> 16;
	for (let i = start; i < end;) {
		// As many as fit 32 bits before the remainder is taken.
		const stop = Math.min(i + 3800, end);
		for (; i < stop; i++) {
			low += bytes[i];
			high += low;
		}
		low %= 65521;
		high %= 65521;
	}
	return high * 65536 + low;
};

module.exports = { adler32, crc32 };
