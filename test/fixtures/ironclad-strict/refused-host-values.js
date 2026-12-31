"use strict";

// What a host cannot give or take as Node.js would: refused, not read as something else.

/**
 * @typedef {object} Given
 * @property {(number | string)[]} mixed several types in a list
 * @property {Map<string, number>} table a table
 * @property {(() => void)=} onRead called when read
 */

/**
 * @param {Given} given what is given
 * @returns {number} how many it lists
 */
const listed = (given) => given.mixed.length; // refused: an expression needs a number type

/**
 * @param {Given} given what is given
 * @returns {number} how many its table holds
 */
const held = (given) => given.table.size; // refused: an expression needs a number type

module.exports = { held, listed };
