"use strict";

/** @type {import("../../../templates/DevServerTestCases").DevServerCaseConfig} */
module.exports = {
	steps: [
		{
			expect: [{ selector: "#app", text: "LAZY_V1" }]
		},
		{
			edit: {
				"lazy.js":
					'document.getElementById("app").textContent = "LAZY_V2";\nif (module.hot) module.hot.accept();\n'
			},
			update: "hot",
			expect: [{ selector: "#app", text: "LAZY_V2" }]
		}
	]
};
