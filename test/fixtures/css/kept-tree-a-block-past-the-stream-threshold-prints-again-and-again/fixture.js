"use strict";

const rules = Array.from(
	{ length: 4000 },
	(_, i) => `.a${i}{margin:${i}px}`
).join("");

/**
 * @returns {string} a stylesheet whose blocks pass the node count a print streams at
 */
const source = () => `@media (min-width:1px){${rules}}@layer x{${rules}}.z{a:b}`;

module.exports = { source };
