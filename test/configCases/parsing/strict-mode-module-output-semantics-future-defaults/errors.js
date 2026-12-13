"use strict";

module.exports = [
	[
		{
			message: /Accessing "arguments\.callee" is not allowed/,
			moduleName: /mod\.js/
		}
	],
	[{ message: /Accessing "arguments\.caller" is not allowed/ }],
	[{ message: /Accessing "arguments\.callee" is not allowed/ }],
	[{ message: /Accessing "arguments\.callee" is not allowed/ }],
	[{ message: /Accessing "arguments\.callee" is not allowed/ }],
	[
		{
			message: /Assigning to the read-only global "undefined" is not allowed/
		}
	],
	[{ message: /Assigning to the read-only global "NaN" is not allowed/ }],
	[{ message: /Assigning to the read-only global "Infinity" is not allowed/ }],
	[{ message: /Assigning to "eval" is not allowed/ }],
	// shadowing `arguments` suppresses the member checks, but the binding itself
	// is a strict-mode SyntaxError
	[{ message: /"arguments" is not allowed as a binding name/ }],
	// the minimizer parses the bundle as the module it is, so it refuses the code too
	...(process.env.WEBPACK_TEST_MINIMIZE
		? [[{ message: /Assigning to eval in strict mode/ }]]
		: [])
];
