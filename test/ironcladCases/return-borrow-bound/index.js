"use strict";

// Rust's `'a: 'b`: what lives for `'a` may be handed back as `'b` only when
// `'a` is known to outlive `'b`; without the bound it may not live long enough.

/**
 * @borrow config 'a
 * @borrow options 'b
 * @param {{ v: number }} config one value
 * @param {{ v: number }} options another
 * @returns {{ v: number }} 'b the larger
 */
const unbounded = (config, options) =>
	config.v > options.v ? config : options;

/**
 * @borrow config 'a
 * @borrow options 'b
 * @outlives 'a 'b
 * @param {{ v: number }} config one value, living at least as long
 * @param {{ v: number }} options another
 * @returns {{ v: number }} 'b the larger
 */
const bounded = (config, options) => (config.v > options.v ? config : options);

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		void unbounded({ v: 2 }, { v: i }).v;
		void bounded({ v: 2 }, { v: i }).v;
	}
};
