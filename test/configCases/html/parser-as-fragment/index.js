const templateSource = require("./template.html");
const tbodySource = require("./tbody.html");
const divSource = require("./div.html");
const documentSource = require("./document.html");
const quoteAttributes = require("../_helpers/quoteAttributes");
const template = quoteAttributes(templateSource);
const tbody = quoteAttributes(tbodySource);
const div = quoteAttributes(divSource);
const document = quoteAttributes(documentSource);

it("should keep context-sensitive tags when parsed in a neutral `template` context", () => {
	// `as: "template"` parses the source as a `<template>`'s inner HTML, so the
	// bare `<td>` survives and its `background` URL is rewritten.
	expect(template).not.toContain('background="./cell.png"');
	expect(template).toMatch(/background="cell\.png"/);
});

it("should accept any context element (`as: \"tbody\"`)", () => {
	// A `<tbody>` context also keeps a bare `<tr><td>`.
	expect(tbody).not.toContain('background="./cell.png"');
	expect(tbody).toMatch(/background="cell\.png"/);
});

it("should respect the chosen context element — a `div` context drops the row", () => {
	// `<div>` can't contain a bare `<tr><td>`, so nothing is extracted.
	// Minified, the stray row goes the way a browser's parse drops it
	if (process.env.WEBPACK_TEST_MINIMIZE) {
		expect(div).not.toContain("<td");
		expect(div).toContain("cell");
	} else {
		expect(div).toContain('background="./cell.png"');
	}
});

it("should parse as a full document by default, dropping the stray row", () => {
	// Minified, the stray row goes the way a browser's parse drops it
	if (process.env.WEBPACK_TEST_MINIMIZE) {
		expect(document).not.toContain("<td");
		expect(document).toContain("cell");
	} else {
		expect(document).toContain('background="./cell.png"');
	}
});
