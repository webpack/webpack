"use strict";

let text = "a";

/**
 * @param {string} given what it becomes
 * @returns {void}
 */
const set = (given) => {
	text = given;
};

module.exports = { set, text };
