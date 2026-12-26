"use strict";

/** @type {import("../../../templates/DevServerTestCases").DevServerCaseConfig} */
module.exports = {
	// The build emits the page; its script brings the stylesheet in.
	page: undefined,
	steps: [
		{
			expect: [
				{ selector: "#app", text: "ONE" },
				{ selector: "#app", style: "color", value: "rgb(255, 0, 0)" }
			]
		},
		{
			edit: { "style.css": "#app { color: green; }\n" },
			update: "hot",
			expect: [{ selector: "#app", style: "color", value: "rgb(0, 128, 0)" }]
		},
		{
			edit: { "text.js": 'export default "TWO";\n' },
			update: "hot",
			expect: [{ selector: "#app", text: "TWO" }]
		}
	]
};
