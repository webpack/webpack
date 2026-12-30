"use strict";

const { describeCases } = require("../templates/Test262Cases");

// Everything but `test/language`, which `test262.spectest.js` runs.
describeCases({
	name: "test262 library",
	baseDirectory: ".",
	directories: ["annexB", "built-ins", "harness", "intl402", "staging"],
	comparesUnbundled: true
});
