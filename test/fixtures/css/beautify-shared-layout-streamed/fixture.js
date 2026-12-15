"use strict";

const fs = require("fs");
const examples =
	fs.readFileSync(
		require.resolve("../beautify-attached-comments/index.css"),
		"utf8"
	) +
	fs.readFileSync(
		require.resolve("../beautify-functional-selectors/index.css"),
		"utf8"
	);
const rules = Array.from(
	{ length: 4000 },
	(_, i) => `/* item ${i} */.n${i}{color:rgba(0,0,0,0.3)}`
).join("");

/**
 * @returns {string} comments and nested layouts in a streamed stylesheet
 */
const source = () => `@media all{${examples}${rules}/* last */}`;

module.exports = { source };
