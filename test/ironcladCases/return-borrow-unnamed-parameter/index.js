"use strict";

// From lib/util/cleverMerge.js's shape: `@returns` names `'a`, which only
// `first` has, yet `second` is handed back too: Rust's E0621.

/**
 * @param {Borrowed<{ id: number }, "a">} first one value
 * @param {Borrowed<{ id: number }>} second another
 * @returns {Borrowed<{ id: number }, "a">} whichever has the larger id
 */
const larger = (first, second) => (first.id > second.id ? first : second);

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		void larger({ id: i }, { id: 1 }).id;
	}
};
