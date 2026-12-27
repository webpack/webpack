"use strict";

/** @type {import("../../../templates/DevServerTestCases").DevServerCaseConfig} */
module.exports = {
	// The build emits the page, so the dev server serves it.
	page: undefined,
	steps: [
		{
			expect: [{ selector: "#foo", style: "color", value: "rgb(255, 0, 0)" }]
		},
		{
			// The page has no script: the entry it depends on carries the edit.
			edit: { "style.css": "#foo { color: green; }\n" },
			update: "hot",
			expect: [{ selector: "#foo", style: "color", value: "rgb(0, 128, 0)" }]
		}
	]
};
