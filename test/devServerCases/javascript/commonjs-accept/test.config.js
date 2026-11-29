"use strict";

/** @type {import("../../../templates/DevServerTestCases").DevServerCaseConfig} */
module.exports = {
	steps: [
		{ expect: [{ selector: "#app", text: "MESSAGE_V1" }] },
		{
			edit: { "message.js": 'module.exports = "MESSAGE_V2";\n' },
			update: "hot",
			expect: [{ selector: "#app", text: "MESSAGE_V2" }]
		}
	]
};
