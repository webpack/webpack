"use strict";

// A class instance may hold private fields, which a `Proxy` breaks, so the
// borrow is only counted.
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
