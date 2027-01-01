"use strict";

// Exporting a module's own value is Rust's `pub static`: the module still has it.

const limits = { depth: 3 };

module.exports.limits = limits;

module.exports.run = () => {
	if (limits.depth !== 3) throw new Error("gone");
};
