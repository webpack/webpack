"use strict";

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function loader(source) {
	// @ts-expect-error `Symbol`, not an `Error`, on purpose
	this.emitWarning(Symbol("symbol warning"));
	// @ts-expect-error `Symbol`, not an `Error`, on purpose
	this.emitError(Symbol("symbol error"));
	this.emitWarning(Object.create(null));
	this.emitError(
		Object.assign(Object.create(null), {
			message: "null proto message",
			stack: "at fake.js:1:1"
		})
	);
	return source;
};
