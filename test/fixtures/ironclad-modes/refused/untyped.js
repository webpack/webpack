"use strict";

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */
/** @import { Borrowed } from "../../../../tooling/ironclad/markers" */

const plain = (value) => ({ value }).value;

/**
 * @param {Borrowed<i32[]>} given numbers
 * @returns {i32} the first of them
 */
const first = (given) => plain(given[0]);

exports.run = () => first([1]);
