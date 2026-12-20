"use strict";

/**
 * @returns {string} opaque values and unsupported grid lists
 */
const source = () =>
	'a{grid-template-columns:1fr 2fr;grid-template-rows:10px\f20px;--grid:"a"\n "b";grid-template-rows:1fr,\n2fr;grid-template-rows:1fr /*! first\nsecond */ 2fr;grid-template-areas:"a\\\nb"\n"c d"}\nb{x:y}';

module.exports = { source };
