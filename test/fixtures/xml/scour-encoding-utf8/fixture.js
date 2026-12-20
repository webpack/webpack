"use strict";

/**
 * @param {string} source the UTF-8 fixture text
 * @param {boolean} littleEndian whether to write little-endian bytes
 * @param {boolean} byteOrderMark whether to include a byte order mark
 * @returns {Buffer} the document encoded as UTF-16
 */
const encodeUtf16 = (source, littleEndian, byteOrderMark) => {
	const text = source.replace('encoding="UTF-8"', 'encoding="UTF-16"');
	const body = Buffer.from(text, "utf16le");
	if (!littleEndian) body.swap16();
	return byteOrderMark
		? Buffer.concat([
				Buffer.from(littleEndian ? [0xff, 0xfe] : [0xfe, 0xff]),
				body
		  ])
		: body;
};

module.exports = { encodeUtf16 };
