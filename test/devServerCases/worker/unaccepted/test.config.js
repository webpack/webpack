"use strict";

/** @type {import("../../../templates/DevServerTestCases").DevServerCaseConfig} */
module.exports = {
	steps: [
		{ expect: [{ selector: "#app", text: "WORKER_V1" }] },
		{
			// The worker accepts nothing, so it asks the page to reload.
			edit: { "message.js": 'module.exports = "WORKER_V2";\n' },
			update: "reload",
			expect: [{ selector: "#app", text: "WORKER_V2" }]
		}
	]
};
