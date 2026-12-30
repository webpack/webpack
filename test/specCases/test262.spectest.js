"use strict";

const { describeCases } = require("../templates/Test262Cases");

describeCases({
	name: "test262",
	baseDirectory: "language",
	directories: ["."]
});
