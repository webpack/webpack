"use strict";

// No plugin in the config: the dev server itself must give the worker a client.
/** @type {import("../../../templates/DevServerTestCases").DevServerCaseConfig} */
module.exports = {
	steps: [
		{ expect: [{ selector: "#app", text: "WORKER_V1" }] },
		{
			edit: { "message.js": 'module.exports = "WORKER_V2";\n' },
			update: "hot",
			expect: [{ selector: "#app", text: "WORKER_V2" }]
		}
	]
};
