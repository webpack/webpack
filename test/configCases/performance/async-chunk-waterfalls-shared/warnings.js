"use strict";

module.exports = [
	[
		/async chunk waterfall: 1 chain loads 3 levels deep/,
		// The entry reaches `modal` in one request, so the chain ends at `c`.
		// `a` and `b` both need the `shared` chunk, which is loaded once.
		/\n {2}a → b → c \(2\d{3} bytes\)\n/
	]
];
