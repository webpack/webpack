"use strict";

const fs = require("fs");
const base = fs.readFileSync(
	require.resolve("../beautify-supports-conditions/index.css"),
	"utf8"
);
const rules = Array.from({ length: 4000 }, (_, i) => `.n${i}{color:red}`).join(
	""
);

/**
 * @returns {string} supports conditions in a block large enough to stream
 */
const source = () =>
	`@supports (display:grid) and (transform-style:preserve-3d) and (backdrop-filter:blur(1px)){${base}${rules}.last{}}`;

module.exports = { source };
