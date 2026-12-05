"use strict";

// a global only from Node.js 11
// eslint-disable-next-line n/prefer-global/text-decoder
const { TextDecoder } = require("util");

// the pages are ISO-8859-1, read as such only where the runtime decodes it
module.exports = () => {
	try {
		return new TextDecoder("iso-8859-1").encoding === "windows-1252";
	} catch (_err) {
		return false;
	}
};
