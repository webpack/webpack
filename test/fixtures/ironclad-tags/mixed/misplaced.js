"use strict";

/**
 * @borrow lists
 * @param {number[]} list read, its tag misspelled
 * @returns {number} how many it has
 */
const count = (list) => list.length;

module.exports.run = () => count([]);
