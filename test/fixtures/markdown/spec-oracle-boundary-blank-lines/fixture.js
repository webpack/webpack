"use strict";

/** @returns {string} an indented block and a non-container after many CRLF blank lines */
exports.source = () => "    code\r\n" + "\r\n".repeat(64) + "paragraph\r\n";
