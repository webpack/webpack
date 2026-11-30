"use strict";

/** @type {import("../../../templates/DevServerTestCases").DevServerCaseConfig} */
module.exports = {
	steps: [
		{ expect: [{ selector: "#app", text: "WORKER_V1" }] },
		{
			// Only the worker imports the message, so only its own client can take it.
			edit: { "message.js": 'module.exports = "WORKER_V2";\n' },
			update: "hot",
			expect: [{ selector: "#app", text: "WORKER_V2" }]
		}
	]
};
