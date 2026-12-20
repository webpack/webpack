"use strict";

/** @type {import("../../../templates/DevServerTestCases").DevServerCaseConfig} */
module.exports = {
	steps: [
		{
			expect: [{ selector: "#app", text: "STRING_V1" }]
		},
		{
			edit: { "page.html": "<p>STRING_V2</p>\n" },
			update: "hot",
			expect: [{ selector: "#app", text: "STRING_V2" }]
		}
	]
};
