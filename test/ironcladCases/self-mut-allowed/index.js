"use strict";

// A method that writes `this` is Rust's `&mut self`, inferred: it may write the value.
class Counter {
	constructor() {
		this.count = 0;
		this.history = [];
	}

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
