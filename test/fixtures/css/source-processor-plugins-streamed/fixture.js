"use strict";

/**
 * @returns {string} a block of 20000 rules, past the node count where it streams, and a rule after it
 */
const source = () => `@media print{${"a{color:red}".repeat(20000)}}b{top:0}`;

module.exports = { source };
