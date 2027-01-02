"use strict";

/** @import { Borrowed, i32 } from "../../../../tooling/ironclad/ironclad" */

/** @typedef {{ at: i32 }} Place */
/** @typedef {{ place: Place, name: string }} Mark */

/**
 * @param {Borrowed<Mark>} mark a mark
 * @returns {Mark} another with the same place, which JavaScript shares
 */
const renamed = (mark) => ({ ...mark, name: "new" });

module.exports = { renamed };
