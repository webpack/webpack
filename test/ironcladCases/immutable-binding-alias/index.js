"use strict";

// Mutability belongs to the binding, as in Rust: `let mut b = a;` may write
// what `a` could not, and `let c = b;` may not write what `b` could.
module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		const a = { count: 0 };
		/** @type {Mutable<{ count: number; }>} */
		const b = a;
		b.count++;
		const c = b;
		c.count++;
	}
};
