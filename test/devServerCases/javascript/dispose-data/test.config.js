"use strict";

/** @type {import("../../../templates/DevServerTestCases").DevServerCaseConfig} */
module.exports = {
	steps: [
		{
			expect: [{ selector: "#app", text: "DATA_V1 1" }]
		},
		{
			edit: {
				"index.js":
					'const count = module.hot && module.hot.data ? module.hot.data.count + 1 : 1;\ndocument.getElementById("app").textContent = "DATA_V2 " + count;\nif (module.hot) {\n\tmodule.hot.dispose((data) => {\n\t\tdata.count = count;\n\t});\n\tmodule.hot.accept();\n}\n'
			},
			update: "hot",
			expect: [{ selector: "#app", text: "DATA_V2 2" }]
		}
	]
};
