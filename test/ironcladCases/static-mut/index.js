"use strict";

// A module's own binding is Rust's `static`. `Mutable<T>` on it is `static
// mut`, which Rust lets code change only in `unsafe` (E0133); `RefCell<T>` is a `static`
// behind a `Mutex`, changed safely. Building it while the module loads is
// its initializer.

/** @type {Mutable<number[]>} */
const counts = [0];
counts.push(0);

/** @type {RefCell<number[]>} */
const cache = [];

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		counts.push(i);
		cache.push(i);
	}
};
