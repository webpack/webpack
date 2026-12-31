"use strict";

// Rust puts `mut` on the binding and `static` on the item, never on the value:
// the type goes on the declaration's `@type`, or on a cast of its initializer,
// and a lifetime is that type's second argument, never a comment of its own.

/** @type {RefCell<Map<string, number>, "static">} */
const counts = new Map();

/** @type {RefCell<{ id: number }[]>} */
/** 'static */
const moved = [];

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		/** @type {{ size: number }} */
		const onValue = { size: 0 };
		onValue.size++;
		/** @type {Mutable<{ size: number }>} */
		const onDeclaration = { size: 0 };
		onDeclaration.size++;
		const onCast = /** @type {Mutable<{ size: number }>} */ ({ size: 0 });
		onCast.size++;
		counts.set(`run-${i}`, onDeclaration.size + onCast.size);
		// A move is the callee's to declare: `push` takes its value by value.
		moved.push({ id: i });
	}
};
