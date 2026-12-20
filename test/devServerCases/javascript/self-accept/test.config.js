"use strict";

/** @type {import("../../../templates/DevServerTestCases").DevServerCaseConfig} */
module.exports = {
	steps: [
		{
			expect: [{ selector: "#app", text: "SELF_V1" }]
		},
		{
			edit: {
				"index.js":
					'document.getElementById("app").textContent = "SELF_V2";\nif (module.hot) module.hot.accept();\n'
			},
			update: "hot",
			expect: [{ selector: "#app", text: "SELF_V2" }]
		}
	]
};
