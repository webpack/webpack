"use strict";

/** @type {import("../../../templates/DevServerTestCases").DevServerCaseConfig} */
module.exports = {
	// `shared.js` holds the runtime and the module `main.js` imports.
	page: `<!doctype html>
<html><head><meta charset="utf-8"></head>
<body><div id="app"></div><script src="/shared.js"></script><script src="/main.js"></script></body></html>`,
	steps: [
		{ expect: [{ selector: "#app", text: "SHARED ONE" }] },
		{
			edit: { "text.js": 'export default "TWO";\n' },
			update: "hot",
			expect: [{ selector: "#app", text: "SHARED TWO" }]
		}
	]
};
