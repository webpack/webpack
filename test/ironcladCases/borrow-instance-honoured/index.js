"use strict";

// Reading a borrowed class instance through a getter, a private field and a
// `&self` method writes nothing; a mutable borrow may call `@mut this` ones.
class Counter {
	#count = 0;

	get count() {
		return this.#count;
	}

	/** @returns {boolean} whether it was ever incremented */
	used() {
		return this.#count > 0;
	}

	/** @mut this */
	increment() {
		this.#count++;
	}
}

/**
 * @borrow counter
 * @param {Counter} counter lent for the call
 * @returns {number} what it read
 */
const read = (counter) => counter.count + (counter.used() ? 1 : 0);

/**
 * @borrowMut counter
 * @param {Counter} counter lent mutably for the call
 */
const bump = (counter) => {
	counter.increment();
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		/** @mut */
		const counter = new Counter();
		bump(counter);
		if (read(counter) !== 2) throw new Error("the borrow read the wrong state");
	}
};
