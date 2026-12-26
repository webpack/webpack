"use strict";

/**
 * @param {number=} depth how deep the `<b>`s nest
 * @returns {string} a `<div>` holding `<b>`s nested one in another
 */
const source = (depth = 100) =>
	`<div>${"<b>".repeat(depth)}x${"</b>".repeat(depth)}</div>`;

module.exports = { source };
