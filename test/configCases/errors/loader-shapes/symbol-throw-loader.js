"use strict";

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function loader() {
	// eslint-disable-next-line no-throw-literal
	throw Symbol("symbol failure");
};
