"use strict";

// Rust puts `mut` on the binding and `static` on the item, never on the value:
// a marker on the value says nothing, one on the declaration does, in its own
// comment or in the JSDoc block that also holds the type.

/**
 * @mut 'static
 * @type {Map<string, number>}
 */
const counts = new Map();

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		const onValue = /** @mut */ { size: 0 };
		onValue.size++;
		/**
		 * @mut
		 * @type {{ size: number }}
		 */
		const onDeclaration = { size: 0 };
		onDeclaration.size++;
		counts.set(`run-${i}`, onDeclaration.size);
	}
};
