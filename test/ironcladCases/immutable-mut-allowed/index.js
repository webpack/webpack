"use strict";

// `Mutable<T>` is Rust's `let mut`: the value may be written to.
module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		/** @type {Mutable<(number | string)[]>} */
		let list = [];
		list.push(i);
		/** @type {Mutable<{ mode: string; }>} */
		const config = { mode: "development" };
		config.mode = "production";
		list = [config.mode];
	}
};
