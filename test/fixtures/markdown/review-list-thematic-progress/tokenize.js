"use strict";

const fs = require("fs");
const { markdown } = require("webpack");
const { parser } = markdown.syntax;

const file = process.argv[2];
if (file === undefined) throw new Error("Missing fixture path");
const source = fs.readFileSync(file, "utf8");
let thematicBreaks = 0;
let lists = 0;
let strong = 0;
const end = parser.tokenize(source, 0, {
	enter: (_input, type) => {
		if (type === parser.TokenType.thematicBreak) thematicBreaks++;
		if (type === parser.TokenType.listUnordered) lists++;
		if (type === parser.TokenType.strong) strong++;
	}
});
process.stdout.write(JSON.stringify({ end, thematicBreaks, lists, strong }));
