"use strict";

// A class instance is borrowed like any value: its private fields still work,
// and a `@mut this` method called through a shared borrow is Rust's E0596.
class Counter {
	#count = 0;

	/** @mut this */
	increment() {
		this.#count++;
	}
}

/**
 * @borrow counter
 * @param {Counter} counter lent for the call
 */
const bump = (counter) => {
	counter.increment();
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		bump(new Counter());
	}
};
