"use strict";

// Rust puts `mut` on the binding and `static` on the item, never on the value:
// a marker on the value is reported as misplaced, and one on the declaration
// counts, in its own comment or in the JSDoc block that also holds the type.

/**
 * @cell 'static
 * @type {Map<string, number>}
 */
const counts = new Map();

/** @type {{ id: number }[]} */
/** @cell 'static */
const moved = [];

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
		// A move is the callee's to declare: `push` takes its value by value.
		moved.push(/** @move */ { id: i });
	}
};
