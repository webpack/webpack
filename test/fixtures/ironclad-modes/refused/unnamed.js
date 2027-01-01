"use strict";

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */
/** @import { Borrowed } from "../../../../tooling/ironclad/markers" */

/**
 * @param {Borrowed<i32[]>} given numbers
 * @returns {i32} the first of them
 */
exports.first = (given) => given[0];
