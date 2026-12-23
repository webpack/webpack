"use strict";

/**
 * @returns {{ code: string, errors: Error[] }} code beside an error, which makes the code unusable
 */
const codeAndError = () => ({
	code: "broken",
	errors: [new Error("failing CSS minifier")]
});

module.exports = { codeAndError };
