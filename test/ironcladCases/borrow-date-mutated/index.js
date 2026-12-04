"use strict";

// Every `Date` setter writes; the getters do not.

/**
 * @borrow date
 * @param {Date} date lent for the call
 * @returns {number} next year
 */
const nextYear = (date) => {
	date.setFullYear(date.getFullYear() + 1);
	return date.getFullYear();
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		nextYear(new Date(0));
	}
};
