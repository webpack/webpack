"use strict";

// Assertions live in the emitted `test.js`; the pages' scripts are not tests.
module.exports = {
	findBundle() {
		return ["./test.js"];
	}
};
