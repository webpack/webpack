"use strict";

const fs = require("fs");
const path = require("path");

/** @returns {string} a deliberately changed suffix under the same boundary */
exports.source = () => fs.readFileSync(path.join(__dirname, "../../spec-paragraph-nested-list-interruption/index.md"), "utf8").replace("foo", "bar");
