"use strict";

const fs = require("fs");
const path = require("path");

/** @returns {string} raw HTML before a reference-state boundary */
exports.source = () => "before <span>html</span>\n\n" + fs.readFileSync(path.join(__dirname, "../../spec-paragraph-nested-list-interruption/index.md"), "utf8");
