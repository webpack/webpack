"use strict";

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function loader() {
	const empty = null;
	const emptyError = new Error("");
	// @ts-expect-error `null`, not an `Error`, on purpose
	this.emitWarning(empty);
	this.emitWarning(emptyError);
	// @ts-expect-error `null`, not an `Error`, on purpose
	this.emitError(empty);
	this.emitError(emptyError);
	// eslint-disable-next-line no-throw-literal
	throw "a string error";
};
