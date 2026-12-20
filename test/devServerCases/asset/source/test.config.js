"use strict";

/** @type {import("../../../templates/DevServerTestCases").DevServerCaseConfig} */
module.exports = {
	steps: [
		{
			expect: [{ selector: "#app", text: "SOURCE_V1" }]
		},
		{
			edit: { "note.txt": "SOURCE_V2\n" },
			update: "hot",
			expect: [{ selector: "#app", text: "SOURCE_V2" }]
		}
	]
};
