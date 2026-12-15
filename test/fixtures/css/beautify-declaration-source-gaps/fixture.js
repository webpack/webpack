"use strict";

/**
 * @returns {string} declaration gaps with physical newline and whitespace variants
 */
const source = () =>
	".sample{color:red;\n\nmargin:0;\r\n\r\npadding:0;\f\fdisplay:block;\r\rposition:relative;\n \t\n.a{x:1}\n\n@media print{color:red;\n\nmargin:0}}";

module.exports = { source };
