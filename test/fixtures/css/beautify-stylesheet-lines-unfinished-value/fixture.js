"use strict";

/**
 * @returns {string} a complete rule before a streamed block ending in an unfinished value
 */
const source = () =>
	`a{color:red}.b{${Array.from(
		{ length: 4000 },
		(_, i) => `.n${i}{x:${i}}`
	).join("")}--x:"foo`;

module.exports = { source };
