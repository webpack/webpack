"use strict";

// A block of over 16,384 nodes is walked as it parses, its prelude first.
/**
 * @returns {string} the stylesheet the test reads
 */
const source = () => {
	let rules = "";
	for (let i = 0; i < 4000; i++) rules += `.a${i}:--h{top:${i}px}`;
	return `@custom-media --n (width>=100px),print;@custom-selector :--h h1,.x;@media (--n) and (hover){${rules}}`;
};

module.exports = { source };
