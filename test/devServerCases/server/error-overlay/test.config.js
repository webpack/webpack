"use strict";

/** @type {import("../../../templates/DevServerTestCases").DevServerCaseConfig} */
module.exports = {
	// The default overlay, which the runner otherwise turns off.
	devServer: { client: { logging: "none" } },
	steps: [
		{ expect: [{ selector: "#app", text: "MESSAGE_V1" }] },
		{
			// An unterminated string is a module parse error.
			edit: { "message.js": 'module.exports = "oops' },
			overlay: true,
			expect: [{ selector: "#app", text: "MESSAGE_V1" }]
		},
		{
			// The client hot-applies the fix after the broken build, no reload.
			edit: { "message.js": 'module.exports = "MESSAGE_V2";\n' },
			update: "hot",
			expect: [{ selector: "#app", text: "MESSAGE_V2" }]
		}
	]
};
