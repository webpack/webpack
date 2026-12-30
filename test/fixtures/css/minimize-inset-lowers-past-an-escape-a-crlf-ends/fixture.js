"use strict";

// The CRLF is one line end closing the escape, so the unit reads `em`. It is
// written in a file this way the line endings a checkout picks leave alone.
/**
 * @returns {string} the stylesheet the test reads
 */
const source = () => ".a{inset:calc(1\\65\r\nm + 1vw) auto}";

module.exports = { source };
