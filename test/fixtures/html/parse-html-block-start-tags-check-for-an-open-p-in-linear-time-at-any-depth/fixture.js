"use strict";

// Each block start tag asks whether a `p` is in button scope, which a walk
// of the open stack once answered in time growing with the nesting depth.
/**
 * @param {number=} n how deep the `<div>`s nest, the snapshots' own where absent
 * @returns {string} the page the test reads
 */
const source = (n) =>
	`<!doctype html><body>${"<div>".repeat(n === undefined ? 100 : n)}x`;

module.exports = { source };
