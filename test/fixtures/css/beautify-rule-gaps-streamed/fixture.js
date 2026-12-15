"use strict";

const fs = require("fs");
const base = fs.readFileSync(
	require.resolve("../beautify-rule-gaps/index.css"),
	"utf8"
);
const rules = Array.from({ length: 4000 }, (_, i) => ` .n${i}{color:red}`).join(
	""
);

/**
 * @returns {string} nested rule gaps inside a block large enough to stream
 */
const source = () =>
	`@media print{\n\n/* first */\n${base}\n\n${rules}\n\n.last{}}`;

module.exports = { source };
