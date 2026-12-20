"use strict";

const fs = require("fs");
const expressions = fs.readFileSync(
	require.resolve("../beautify-calc-expressions/index.css"),
	"utf8"
);
const rules = Array.from({ length: 4000 }, (_, i) => `.n${i}{color:red}`).join("");

/**
 * @returns {string} math declarations in a stylesheet large enough to stream
 */
const source = () => `@media all{${expressions}${rules}}`;

module.exports = { source };
