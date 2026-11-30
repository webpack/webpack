"use strict";

/** @type {import("../../../templates/DevServerTestCases").DevServerCaseConfig} */
module.exports = {
	// The build emits the page, so the dev server serves it.
	page: undefined,
	steps: [
		{
			expect: [{ selector: "#foo", text: "PAGE_V1" }]
		},
		{
			// A page nothing imports declines its edit, so the client reloads, as Vite does.,
			edit: {
				"index.html":
					'<!DOCTYPE html>\n<html>\n<head><meta charset="utf-8"><title>entry</title><script src="./index.js"></script></head>\n<body><p id="foo">PAGE_V2</p></body>\n</html>\n'
			},
			update: "reload",
			expect: [{ selector: "#foo", text: "PAGE_V2" }]
		}
	]
};
