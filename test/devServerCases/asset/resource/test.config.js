"use strict";

/** @type {import("../../../templates/DevServerTestCases").DevServerCaseConfig} */
module.exports = {
	steps: [
		{
			expect: [{ selector: "#app", text: "RESOURCE_V1" }]
		},
		{
			edit: { "note.txt": "RESOURCE_V2\n" },
			update: "hot",
			expect: [{ selector: "#app", text: "RESOURCE_V2" }]
		}
	]
};
