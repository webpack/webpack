"use strict";

// `@mut this` is Rust's `&mut self`: the method may write the value.
class Counter {
	constructor() {
		this.count = 0;
		this.history = [];
	}

	/** @mut this */
	increment() {
		this.count++;
		this.history.push(this.count);
	}
}

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		new Counter().increment();
	}
};
