"use strict";

const fs = require("fs");
const path = require("path");

/** @returns {string} a definition before an indented-code boundary */
exports.source = () =>
	fs.readFileSync(path.join(__dirname, "../../spec-reference-label-escapes/index.md"), "utf8") +
	"\n" +
	fs.readFileSync(path.join(__dirname, "../../spec-gfm-nested-list-check-state/index.md"), "utf8");
