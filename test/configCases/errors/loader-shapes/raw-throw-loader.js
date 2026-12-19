"use strict";

/** @type {import("../../../../").RawLoaderDefinition} */
const loader = function loader() {
	throw new Error("thrown from a raw loader");
};

loader.raw = true;

module.exports = loader;
