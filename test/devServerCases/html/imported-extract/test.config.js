"use strict";

/** @type {import("../../../templates/DevServerTestCases").DevServerCaseConfig} */
module.exports = {
	steps: [
		{
			expect: [{ selector: "#app", text: "" }]
		},
		{
			// The page module patches the body it imports in place.,
			edit: {
				"page.html":
					'<!DOCTYPE html>\n<html>\n<head><meta charset="utf-8"><title>PATCH_V2</title></head>\n<body><p id="foo">PATCH_V2</p></body>\n</html>\n'
			},
			update: "hot",
			expect: [{ selector: "#foo", text: "PATCH_V2" }]
		}
	]
};
