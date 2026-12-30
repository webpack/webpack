"use strict";

// A block a drop has settled again, where weighing each of its custom
// properties against every one before it read the block in quadratic time.
/**
 * @returns {string} the stylesheet the test reads
 */
const source = () => {
	let body = "";
	for (let i = 0; i < 40000; i++) body += `--p${i}:1;`;
	return `a{${body}color:red;color:red}`;
};

module.exports = { source };
