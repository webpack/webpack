"use strict";

/** @type {import("../../../templates/DevServerTestCases").DevServerCaseConfig} */
module.exports = {
	// The page asks for a module script; classic output loads it with `defer`.
	page: undefined,
	steps: [
		{ expect: [{ selector: "#app", text: "ONE" }] },
		{
			edit: { "text.js": 'export default "TWO";\n' },
			update: "hot",
			expect: [{ selector: "#app", text: "TWO" }]
		}
	]
};
