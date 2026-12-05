"use strict";

// `@mut` is Rust's `let mut`: the value may be written to.
module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		/** @mut */
		let list = [];
		list.push(i);
		/** @mut */
		const config = { mode: "development" };
		config.mode = "production";
		list = [config.mode];
	}
};
