"use strict";

// A final loader must hand back a Buffer or a string; anything else is reported
// without a `from` prefix, since the error is webpack's rather than the loader's.
// It returns a number, not a Buffer or a string: the case tests that error
/** @type {() => number} */
module.exports = function loader() {
	return 42;
};
