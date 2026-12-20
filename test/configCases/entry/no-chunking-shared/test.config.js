"use strict";

module.exports = {
	evaluateScriptOnAttached: true,
	findBundle() {
		return ["./async-chunks.js", "./no-async-chunks.js"];
	}
};
