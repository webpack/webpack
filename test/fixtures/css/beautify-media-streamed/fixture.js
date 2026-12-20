"use strict";

const fs = require("fs");
const base = fs.readFileSync(require.resolve("../beautify-media-query-lists/index.css"), "utf8");
const rules = Array.from({ length: 4000 }, (_, i) => `.n${i}{x:${i}}`).join("");

/**
 * @returns {string} media query lists inside a block large enough to stream
 */
const source = () => `@media print{${base}${rules}}`;

module.exports = { source };
