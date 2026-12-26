"use strict";

/** @type {import("../../../templates/DevServerTestCases").DevServerCaseConfig} */
module.exports = {
	// The page logs through `webpack/lib/logging/runtime`, as a client does.
	steps: [
		{ expect: [{ selector: "#app", text: "ONE" }] },
		{
			edit: { "text.js": 'export default "TWO";\n' },
			update: "hot",
			expect: [{ selector: "#app", text: "TWO" }]
		}
	]
};
