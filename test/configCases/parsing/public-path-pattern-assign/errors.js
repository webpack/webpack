"use strict";

const refused =
	/__webpack_public_path__ must not be assigned from a pattern, which takes one element of what the right side names: assign the value to it instead/;

// One per module assigning from a pattern; the order they are reported in is the
// order the modules are built, so both read the same.
module.exports = [
	[{ message: refused }],
	[{ message: refused }],
	[{ message: refused }]
];
