"use strict";

// Rust's `#[must_use]` on `Result`: an error a callback is handed and never
// reads is dropped unseen, which rustc warns about. Naming it `_err` ignores
// it on purpose, as `let _ = result;` does.

/**
 * @param {(err: Error | null, value?: number) => void} callback called with the outcome
 */
const load = (callback) => {
	callback(null, 1);
};

module.exports.run = () => {
	load((err, value) => {
		void value;
	});
	load((_err, value) => {
		void value;
	});
	load((err, value) => {
		if (err) throw err;
		void value;
	});
};
