"use strict";

// The instrumenter reads positions with this very file: the program gets a copy
// of its own, which is checked as any other.
module.exports.run = () => {
	const LocConverter = require("../../../lib/util/LocConverter");

	const { line } = new LocConverter("a\nb", "javascript").get(2);
	if (line !== 2) throw new Error(`line ${line}`);
};
