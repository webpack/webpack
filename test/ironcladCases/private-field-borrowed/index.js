"use strict";

// A `#field` is read off the real object, as JavaScript's brand check demands,
// so another instance lent as `@borrow` can still be compared; writing its
// `#field` through that shared borrow is E0594, as Rust's `other.x = …` through
// `&Point` is.

class Point {
	#x = 1;

	/**
	 * @borrow other
	 * @param {Point} other compared with
	 * @returns {boolean} whether both are at the same place
	 */
	same(other) {
		return this.#x === other.#x && #x in other;
	}

	/**
	 * @borrow other
	 * @param {Point} other moved onto this one, read-only
	 */
	move(other) {
		other.#x = this.#x;
	}
}

module.exports.run = () => {
	const a = new Point();
	const b = new Point();
	a.same(b);
	a.move(b);
};
