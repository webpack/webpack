"use strict";

/** @type {import("../../../templates/DevServerTestCases").DevServerCaseConfig} */
module.exports = {
	// The build emits the page, so the dev server serves it.
	page: undefined,
	steps: [
		{
			expect: [{ selector: "#app", text: "INLINE_V1" }]
		},
		{
			// The edit is to the page itself.,
			edit: {
				"index.html":
					'<!DOCTYPE html>\n<html>\n<head><meta charset="utf-8"><title>entry</title></head>\n<body><div id="app"></div><script>document.getElementById("app").textContent = "INLINE_V2";</script></body>\n</html>\n'
			},
			update: "reload",
			expect: [{ selector: "#app", text: "INLINE_V2" }]
		}
	]
};
