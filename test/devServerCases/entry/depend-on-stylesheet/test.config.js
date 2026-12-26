"use strict";

/** @type {import("../../../templates/DevServerTestCases").DevServerCaseConfig} */
module.exports = {
	// `style.js` holds the runtime `main.js` depends on.
	page: `<!doctype html>
<html><head><meta charset="utf-8"><link rel="stylesheet" href="/style.css"></head>
<body><div id="app"></div><script src="/style.js"></script><script src="/main.js"></script></body></html>`,
	steps: [
		{
			expect: [
				{ selector: "#app", text: "ONE" },
				{ selector: "#app", style: "color", value: "rgb(255, 0, 0)" }
			]
		},
		{
			edit: { "style.css": "#app { color: green; }\n" },
			update: "hot",
			expect: [{ selector: "#app", style: "color", value: "rgb(0, 128, 0)" }]
		},
		{
			edit: { "text.js": 'export default "TWO";\n' },
			update: "hot",
			expect: [{ selector: "#app", text: "TWO" }]
		}
	]
};
