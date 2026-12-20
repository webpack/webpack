"use strict";

/** @type {import("../../../templates/DevServerTestCases").DevServerCaseConfig} */
module.exports = {
	// An entry's initial CSS is a file of its own, which the page links.
	page: `<!doctype html>
<html><head><meta charset="utf-8"><link rel="stylesheet" href="/main.css"></head>
<body><div id="app"></div><script src="/main.js"></script></body></html>`,
	steps: [
		{
			expect: [{ selector: "#app", style: "color", value: "rgb(255, 0, 0)" }]
		},
		{
			edit: { "style.module.css": ".title { color: green; }\n" },
			update: "hot",
			expect: [{ selector: "#app", style: "color", value: "rgb(0, 128, 0)" }]
		}
	]
};
