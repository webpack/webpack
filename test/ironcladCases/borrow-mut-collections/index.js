"use strict";

// A mutable borrow may write to every kind of collection.

/**
 * @param {MutablyBorrowed<Map<string, number>>} lookup lent mutably
 * @param {MutablyBorrowed<Set<string>>} names lent mutably
 * @param {MutablyBorrowed<Date>} date lent mutably
 */
const update = (lookup, names, date) => {
	lookup.set("a", 1);
	names.add("a");
	date.setFullYear(2000);
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		update(new Map(), new Set(), new Date(0));
	}
};
