"use strict";

// Each rule a tag says is held to, told where the file as written breaks it.

/**
 * @borrow list
 * @param {string[]} list read
 * @returns {number} how many it had
 */
const written = (list) => { /** @mut */ const own = ["a"]; list.push(own[0]); return 1; };

/**
 * @once done
 * @param {() => void} done called once
 * @returns {void}
 */
const twice = (done) => {
	done();
	done();
};

/**
 * @borrowMut a
 * @borrow b
 * @param {string[]} a written
 * @param {string[]} b read
 * @returns {void}
 */
const both = (a, b) => {
	a.push(b[0]);
};

/**
 * @returns {void}
 */
const conflicts = () => {
	/** @mut @type {string[]} */
	const list = ["a"];
	both(list, list);
};

module.exports = { conflicts, twice, written };
