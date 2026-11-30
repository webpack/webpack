"use strict";

/** @type {import("../../../templates/DevServerTestCases").DevServerCaseConfig} */
module.exports = {
	steps: [
		{
			expect: [{ selector: "#app", text: "PLAIN_V1" }]
		},
		{
			// Nothing accepts it, so the update aborts and the client reloads.,
			edit: { "message.js": 'module.exports = "PLAIN_V2";\n' },
			update: "reload",
			expect: [{ selector: "#app", text: "PLAIN_V2" }]
		}
	]
};
