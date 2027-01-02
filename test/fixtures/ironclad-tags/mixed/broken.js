"use strict";

/**
 * @borrow list
 * @param {number[]} list read
 * @returns {number} how many it has now
 */
const grow = (list) => list.push(1);

module.exports.run = () => grow([]);
