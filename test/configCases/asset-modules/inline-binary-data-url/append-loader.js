"use strict";

/** @type {import("../../../../").RawLoaderDefinition} */
const loader = function (source) {
	return Buffer.concat([source, Buffer.from([0xff])]);
};

loader.raw = true;
module.exports = loader;
