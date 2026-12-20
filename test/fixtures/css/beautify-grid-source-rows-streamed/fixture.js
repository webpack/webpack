"use strict";

const { source: gridSource } = require("../beautify-grid-source-rows/fixture");

const rules = Array.from({ length: 4000 }, (_, i) => `.n${i}{x:${i}}`).join("");

/**
 * @returns {string} authored grid rows in a block large enough to stream
 */
const source = () => `@media print{${gridSource()}${rules}}`;

module.exports = { source };
