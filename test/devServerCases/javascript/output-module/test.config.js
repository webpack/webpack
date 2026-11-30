"use strict";

/** @type {import("../../../templates/DevServerTestCases").DevServerCaseConfig} */
module.exports = {
	page: `<!doctype html>
<html><head><meta charset="utf-8"></head>
<body><div id="app"></div><script type="module" src="/main.js"></script></body></html>`,
	steps: [
		{
			expect: [{ selector: "#app", text: "MJS_V1" }]
		},
		{
			edit: { "message.js": 'export const message = "MJS_V2";\n' },
			update: "hot",
			expect: [{ selector: "#app", text: "MJS_V2" }]
		}
	]
};
