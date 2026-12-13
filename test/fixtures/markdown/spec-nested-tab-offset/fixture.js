"use strict";

const fs = require("fs");
const path = require("path");

/**
 * @returns {string} the shared nested-list case after an ignored prefix
 */
exports.source = () =>
    "BEFORE\n" + fs.readFileSync(path.join(__dirname, "../prettier-tests-format-markdown-list-parser-regression-issue-19146-md-2fa0bd6bb65e/index.md"), "utf8");
