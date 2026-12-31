"use strict";

// Only an instance or a record counts its holders: a number has no place for one.

/** @import { i32, ReferenceCounted } from "../../../tooling/ironclad/ironclad" */

/** @typedef {i32} Id */

/**
 * @param {ReferenceCounted<Id>} id an id // refused: `ReferenceCounted<Id>` counts who holds a record or an instance of a class, as Rust's `Rc`: declare `Id` as one
 * @returns {i32} it
 */
const run = (id) => id;

module.exports = { run };
