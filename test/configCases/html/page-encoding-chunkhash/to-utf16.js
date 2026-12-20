"use strict";

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function toUtf16(source) {
	const text = Buffer.isBuffer(source) ? source.toString("utf8") : source;
	return Buffer.concat([
		Buffer.from([0xff, 0xfe]),
		Buffer.from(text.replace(' charset="utf-8"', ""), "utf16le")
	]);
};

module.exports.raw = true;
