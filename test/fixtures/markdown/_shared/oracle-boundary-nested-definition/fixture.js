"use strict";

const fs = require("fs");
const path = require("path");

/** @returns {string} a nested definition before an indented-code boundary */
exports.source = () =>
	"> [ref]: /url\n\n" +
	fs.readFileSync(path.join(__dirname, "../../spec-gfm-nested-list-check-state/index.md"), "utf8");
