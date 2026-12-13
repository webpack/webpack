"use strict";

const fs = require("fs");
const { markdown } = require("webpack");

const file = process.argv[2];
if (file === undefined) throw new Error("Missing fixture path");
const source = fs.readFileSync(file, "utf8");
process.stdout.write(String(markdown.syntax.parser.tokenize(source, 0)));
