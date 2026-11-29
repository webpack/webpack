"use strict";

/** @type {import("../../../templates/DevServerTestCases").DevServerCaseConfig} */
module.exports = {
	steps: [
		{
			expect: [{ selector: "#app", text: "red" }]
		},
		{
			edit: { "style.css": "#app{color:green}\n" },
			update: "hot",
			expect: [{ selector: "#app", text: "green" }]
		}
	]
};
