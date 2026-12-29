"use strict";

// Writes through the nested export `nested` of `./nested-bridge`.
module.exports = (receiver) => {
	require("./nested-bridge").nested.cjsWrittenNested = receiver;
};
