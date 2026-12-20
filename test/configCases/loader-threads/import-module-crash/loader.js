"use strict";

const onPoolThread = require("../../../helpers/onPoolThread");

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function () {
	const callback = this.async();

	if (!onPoolThread()) {
		// The pool gave up on the crashing threads and runs the job here instead
		callback(null, "module.exports = 'main thread';");
		return;
	}
	this.importModule("./nested", {}, () => {});
	setTimeout(() => process.exit(1), 10);
};
