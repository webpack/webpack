"use strict";

/** @type {import("../../../templates/DevServerTestCases").DevServerCaseConfig} */
module.exports = {
	steps: [
		{
			expect: [{ selector: "#app", text: "ESM_V1" }]
		},
		{
			edit: { "message.js": 'export const message = "ESM_V2";\n' },
			update: "hot",
			expect: [{ selector: "#app", text: "ESM_V2" }]
		}
	]
};
