"use strict";

// Beside the class, in its folder: the same module, Rust's `store::count`.

/**
 * @param {Borrowed<import("./store").Store>} store reached from its own module, which Rust allows
 * @returns {number} how many it keeps
 */
module.exports = (store) => store._items.length;
