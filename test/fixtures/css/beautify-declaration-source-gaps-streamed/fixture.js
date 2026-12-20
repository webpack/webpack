"use strict";

const rules = Array.from({ length: 5000 }, (_, i) => `.n${i}{x:${i}}`).join("");

/**
 * @returns {string} declaration gaps around a nested block that also streams
 */
const source = () =>
	`a{color:red;\n\nmargin:0;\n\n@media print{${rules}}\n\npadding:0}`;

module.exports = { source };
