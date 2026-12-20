"use strict";

// A `p` held open below a `<button>`, which bounds button scope, so each
// block start tag nested inside it finds the `p` out of scope.
/**
 * @param {number=} n how deep the `<div>`s nest, the snapshots' own where absent
 * @returns {string} the page the test reads
 */
const source = (n) =>
	`<!doctype html><body><p><button>${"<div>".repeat(n === undefined ? 100 : n)}x`;

module.exports = { source };
