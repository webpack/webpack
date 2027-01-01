"use strict";

// A file required in the middle of a run builds its own state as it loads, as one
// required before it does: those writes are no writes to a `static`.
module.exports.run = () => {
	const { classOf, mark, next } = require("./table");

	if (classOf(65) !== 1) throw new Error("built while loading");
	if (next("a1", 0) !== 2) throw new Error("searched from `lastIndex`");
	// This one runs after it loaded: E0594.
	mark(66);
};
