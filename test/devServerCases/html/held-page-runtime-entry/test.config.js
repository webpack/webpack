"use strict";

/** @type {import("../../../templates/DevServerTestCases").DevServerCaseConfig} */
module.exports = {
	// The build emits the page, so the dev server serves it.
	page: undefined,
	steps: [
		{
			expect: [
				{ selector: "#foo", text: "PAGE_V1" },
				{ selector: "#client", text: "CLIENT_RAN" }
			]
		},
		{
			// A script depends on the page, which loads its own entry's script and reloads from it.
			edit: {
				"index.html":
					'<!DOCTYPE html>\n<html>\n<head><meta charset="utf-8"><title>entry</title></head>\n<body><p id="foo">PAGE_V2</p><p id="client"></p></body>\n</html>\n'
			},
			update: "reload",
			expect: [
				{ selector: "#foo", text: "PAGE_V2" },
				{ selector: "#client", text: "CLIENT_RAN" }
			]
		}
	]
};
