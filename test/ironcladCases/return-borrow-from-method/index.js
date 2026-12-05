"use strict";

// A method's output borrows from `this` unless told otherwise, so handing
// back a borrowed parameter needs its lifetime named; rustc gives no code.
class Chooser {
	constructor() {
		this.count = 0;
	}

	/**
	 * @borrow item
	 * @param {{ id: number }} item an item
	 * @returns {{ id: number }} the same item
	 */
	choose(item) {
		return item;
	}
}

module.exports.run = () => {
	const chooser = new Chooser();
	for (let i = 0; i < 3; i++) {
		void chooser.choose({ id: i }).id;
	}
};
