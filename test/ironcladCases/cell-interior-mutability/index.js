"use strict";

// Rust's `RefCell`: a field declared `@cell` may be written through `&self`,
// as `self.cache.borrow_mut().insert(…)` is; writing any other field makes the
// method `&mut self`, which an immutable binding cannot call.
class Resolver {
	constructor() {
		/** @type {InteriorMutable<Map<string, string>>} */
		this.cache = new Map();
		this.hits = 0;
	}

	/**
	 * @param {string} key what to resolve
	 * @returns {string} the cached or new value
	 */
	resolve(key) {
		const cached = this.cache.get(key);
		if (cached !== undefined) return cached;
		const value = key.toUpperCase();
		this.cache.set(key, value);
		this.hits++;
		return value;
	}
}

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		const resolver = new Resolver();
		resolver.resolve(`key-${i}`);
		resolver.cache.set("seen", "yes");
	}
};
