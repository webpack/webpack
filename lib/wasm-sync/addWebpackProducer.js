/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const { version } = require("../../package.json");

const CUSTOM_SECTION = 0;
const WASM_HEADER_SIZE = 8;
const PRODUCERS = Buffer.from("producers");
const SDK = Buffer.from("sdk");
const WEBPACK = Buffer.from("Webpack");

/** @typedef {{ offset: number, end: number }} Cursor */

/**
 * Reads a WebAssembly variable-length unsigned 32-bit integer.
 * @param {Buffer} binary WebAssembly bytes
 * @param {Cursor} cursor read position and limit
 * @returns {number} decoded integer
 */
const readUint32 = (binary, cursor) => {
	let value = 0;
	for (let shift = 0; shift <= 28 && cursor.offset < cursor.end; shift += 7) {
		const byte = binary[cursor.offset++];
		if (shift === 28 && byte > 0x0f) break;
		value |= (byte & 0x7f) << shift;
		if (byte < 0x80) return value >>> 0;
	}
	throw new RangeError("Invalid WebAssembly unsigned integer");
};

/**
 * @param {number} value unsigned 32-bit integer
 * @returns {Buffer} encoded integer
 */
const encodeUint32 = (value) => {
	const bytes = [];
	while (value >= 0x80) {
		bytes.push((value & 0x7f) | 0x80);
		value >>>= 7;
	}
	bytes.push(value);
	return Buffer.from(bytes);
};

/**
 * @param {Buffer} binary WebAssembly bytes
 * @param {Cursor} cursor read position and limit
 * @returns {Buffer} name bytes
 */
const readName = (binary, cursor) => {
	const length = readUint32(binary, cursor);
	const start = cursor.offset;
	cursor.offset += length;
	if (cursor.offset > cursor.end) {
		throw new RangeError("Invalid WebAssembly name length");
	}
	return binary.subarray(start, cursor.offset);
};

const webpackVersion = Buffer.from(version);
const webpackProducer = Buffer.concat([
	encodeUint32(WEBPACK.length),
	WEBPACK,
	encodeUint32(webpackVersion.length),
	webpackVersion
]);
const sdkField = Buffer.concat([
	encodeUint32(SDK.length),
	SDK,
	encodeUint32(1),
	webpackProducer
]);

/**
 * @param {Buffer[]} fields encoded field count and fields
 * @returns {Buffer} producers custom section
 */
const encodeSection = (fields) => {
	const payload = Buffer.concat([
		encodeUint32(PRODUCERS.length),
		PRODUCERS,
		...fields
	]);
	return Buffer.concat([
		Buffer.from([CUSTOM_SECTION]),
		encodeUint32(payload.length),
		payload
	]);
};

/**
 * Adds webpack to the SDK field of a producers section.
 * @param {Buffer} binary WebAssembly bytes
 * @param {Cursor} cursor producers payload bounds
 * @returns {Buffer | undefined} new section, if an entry can be added
 */
const extendSection = (binary, cursor) => {
	const countStart = cursor.offset;
	const fieldCount = readUint32(binary, cursor);
	const fieldsStart = cursor.offset;
	let sdkCountOffset = -1;
	let sdkValuesStart = 0;
	let sdkEnd = 0;
	let sdkCount = 0;

	for (let field = 0; field < fieldCount; field++) {
		const name = readName(binary, cursor);
		const countOffset = cursor.offset;
		const count = readUint32(binary, cursor);
		const valuesStart = cursor.offset;
		const isSdk = name.equals(SDK);
		for (let entry = 0; entry < count; entry++) {
			const producer = readName(binary, cursor);
			readName(binary, cursor);
			if (isSdk && producer.equals(WEBPACK)) return;
		}
		if (isSdk) {
			sdkCountOffset = countOffset;
			sdkValuesStart = valuesStart;
			sdkEnd = cursor.offset;
			sdkCount = count;
		}
	}

	if (cursor.offset !== cursor.end) return;
	if (sdkCountOffset < 0) {
		return encodeSection([
			encodeUint32(fieldCount + 1),
			binary.subarray(fieldsStart, cursor.end),
			sdkField
		]);
	}
	return encodeSection([
		binary.subarray(countStart, sdkCountOffset),
		encodeUint32(sdkCount + 1),
		binary.subarray(sdkValuesStart, sdkEnd),
		webpackProducer,
		binary.subarray(sdkEnd, cursor.end)
	]);
};

/**
 * Records webpack in the rewritten module's producers section.
 * @param {Buffer} binary rewritten WebAssembly module
 * @returns {Buffer} WebAssembly module with producer metadata
 */
module.exports = (binary) => {
	const cursor = { offset: WASM_HEADER_SIZE, end: binary.length };
	try {
		while (cursor.offset < binary.length) {
			const sectionStart = cursor.offset;
			const id = binary[cursor.offset++];
			const length = readUint32(binary, cursor);
			const end = cursor.offset + length;
			if (end > binary.length) return binary;

			if (id === CUSTOM_SECTION) {
				cursor.end = end;
				if (readName(binary, cursor).equals(PRODUCERS)) {
					const section = extendSection(binary, cursor);
					return section
						? Buffer.concat([
								binary.subarray(0, sectionStart),
								section,
								binary.subarray(end)
							])
						: binary;
				}
				cursor.end = binary.length;
			}
			cursor.offset = end;
		}
	} catch (error) {
		// An invalid custom section can be ignored by the Wasm engine.
		if (error instanceof RangeError) return binary;
		throw error;
	}
	return Buffer.concat([binary, encodeSection([encodeUint32(1), sdkField])]);
};
