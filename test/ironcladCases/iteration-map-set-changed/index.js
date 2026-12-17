"use strict";

// Inserting into the `Map` or `Set` a loop reads borrows it mutably while the
// loop still holds it.
module.exports.run = () => {
	/** @type {Mutable<Map<string, number>>} */
	const byName = new Map([["main", 1]]);
	for (const [name, count] of byName) {
		byName.set(`${name}-copy`, count);
		if (byName.size > 3) break;
	}
	/** @type {Mutable<Set<string>>} */
	const names = new Set(["main"]);
	for (const name of names) {
		names.add(`${name}-copy`);
		if (names.size > 3) break;
	}
};
