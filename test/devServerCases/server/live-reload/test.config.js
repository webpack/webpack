"use strict";

/** @type {import("../../../templates/DevServerTestCases").DevServerCaseConfig} */
module.exports = {
	// Without HMR the client reloads the page on every rebuild.
	devServer: { hot: false, liveReload: true },
	steps: [
		{ expect: [{ selector: "#app", text: "MESSAGE_V1" }] },
		{
			edit: { "message.js": 'module.exports = "MESSAGE_V2";\n' },
			update: "reload",
			expect: [{ selector: "#app", text: "MESSAGE_V2" }]
		}
	]
};
