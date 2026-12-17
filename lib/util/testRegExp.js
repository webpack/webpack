/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Tests a string against a user regexp from its start, whatever `lastIndex` a global or sticky regexp kept from the last call.
 * It calls `test`, so a `RegExp` subclass that overrides `test` still decides.
 * @param {RegExp} regExp the regexp
 * @param {string} string the string to test
 * @returns {boolean} true, when the regexp matches the string
 */
const testRegExp = (regExp, string) => {
	// Writing only a changed `lastIndex` spares a read-only one that `test` leaves alone.
	if ((regExp.global || regExp.sticky) && regExp.lastIndex !== 0) {
		regExp.lastIndex = 0;
	}
	return regExp.test(string);
};

module.exports = testRegExp;
