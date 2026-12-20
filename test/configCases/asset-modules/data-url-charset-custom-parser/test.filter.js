"use strict";

// a global only from Node.js 11
// eslint-disable-next-line n/prefer-global/text-decoder
const { TextDecoder } = require("util");

// a runtime without full ICU (Node.js 10) decodes UTF-8 and UTF-16 only
module.exports = () => {
	try {
		return new TextDecoder("iso-8859-1").encoding === "windows-1252";
	} catch (_err) {
		return false;
	}
};
