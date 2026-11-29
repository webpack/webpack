"use strict";

/** @type {import("../../../templates/DevServerTestCases").DevServerCaseConfig} */
module.exports = {
	steps: [
		{
			expect: [{ selector: "#app", text: "JSON_V1" }]
		},
		{
			edit: { "data.json": '{ "message": "JSON_V2" }\n' },
			update: "hot",
			expect: [{ selector: "#app", text: "JSON_V2" }]
		}
	]
};
