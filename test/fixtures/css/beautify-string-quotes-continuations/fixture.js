"use strict";

/**
 * @returns {string} quoted strings with physical continuation variants
 */
const source = () =>
  "a{content:'a\\\nb';content:'a\\\r\nb';content:'a\\\rb';content:'a\\\fb'}";

module.exports = { source };
