"use strict";

// Rust's `fn first<'a>(items: &'a [T]) -> &'a T`: what comes back may live as
// long as the input does, so the caller keeping it is no fault of the borrower.
/** @type {RefCell<{ id: number }[]>} */
const picked = [];

/**
 * @param {Borrowed<{ id: number }[], "a">} items lent for the call
 * @returns {Borrowed<{ id: number }, "a">} the first of them
 */
const first = (items) => items[0];

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		picked.push(first([{ id: i }]));
	}
};

module.exports.dispose = () => {
	picked.length = 0;
};
