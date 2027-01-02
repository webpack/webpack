"use strict";

const BIG = Array.from(
	{ length: 2000 },
	(_, i) => `.c${i}>d${i}{color:red;margin:${i + 1}px}`
).join("");

/**
 * @returns {string} the stylesheet the test reads
 */
const source = () =>
	`@layer l{${BIG}@media print{.p{top:0}}}@layer l{@media print{.q{left:0}}}@layer l{@media print{.r{top:0}}.y{top:0}}@layer l{.y{top:0}}@layer l{.z{left:0}}`;

module.exports = { source };
