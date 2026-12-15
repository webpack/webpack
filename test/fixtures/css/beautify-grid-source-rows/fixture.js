"use strict";

/**
 * @returns {string} grid values with authored rows and physical newline variants
 */
const source = () =>
	'a{grid-template-areas:"header header"\n"main   sidebar"\n"footer footer";grid-template-columns:[full-start] minmax(1em, 1fr)\r\n[main-start] 500px\r\n[full-end];grid-template:"a a" 10px\r"b b" 20px\r/ minmax(1em, 1fr) auto!important;grid-template-columns:minmax(1em, 1fr) minmax(1em, 80ch) minmax(1em, 1fr);grid-template-rows:minmax(\n1em, 1fr) auto;grid:[top] 1fr\n[bottom] 2fr;grid-template-rows:\n10px 20px}';

module.exports = { source };
