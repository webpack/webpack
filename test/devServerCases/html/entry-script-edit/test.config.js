"use strict";

/** @type {import("../../../templates/DevServerTestCases").DevServerCaseConfig} */
module.exports = {
	// The build emits the page, so the dev server serves it.
	page: undefined,
	steps: [
		{
			expect: [{ selector: "#app", text: "SCRIPT_V1" }]
		},
		{
			edit: {
				"index.js":
					'document.getElementById("app").textContent = "SCRIPT_V2";\nif (module.hot) module.hot.accept();\n'
			},
			update: "hot",
			expect: [{ selector: "#app", text: "SCRIPT_V2" }]
		}
	]
};
