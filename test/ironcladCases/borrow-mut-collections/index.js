"use strict";

// A mutable borrow may write to every kind of collection.

/**
 * @borrowMut lookup
 * @borrowMut names
 * @borrowMut date
 * @param {Map<string, number>} lookup lent mutably
 * @param {Set<string>} names lent mutably
 * @param {Date} date lent mutably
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
