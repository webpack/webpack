"use strict";

/** @type {import("../../../templates/DevServerTestCases").DevServerCaseConfig} */
module.exports = {
	steps: [
		{
			expect: [{ selector: "#app", text: "INLINE_V1" }]
		},
		{
			edit: { "note.txt": "INLINE_V2\n" },
			update: "hot",
			expect: [{ selector: "#app", text: "INLINE_V2" }]
		}
	]
};
