"use strict";

// Types `index.js` imports: a union declared in another file is checked the same.

/** @typedef {"stat" | "read" | "watch"} Operation */

/**
 * @typedef {object} Job
 * @property {Operation} operation what the job does
 * @property {string} path what it does it to
 */

module.exports = {};
