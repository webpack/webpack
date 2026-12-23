"use strict";

const createTestCases = require("../_helpers/createTestCases");

module.exports = createTestCases({
	nothing: {
		usedExports: [],
		expect: {
			any: ["fn", "im2"]
		}
	},
	pureTpl: {
		usedExports: ["pureTpl"],
		expect: {
			any: ["fn", "im1", "im2"]
		}
	},
	unknownTpl: {
		usedExports: ["unknownTpl"],
		expect: {
			any: ["fn", "im2"]
		}
	},
	impureTpl: {
		usedExports: ["impureTpl"],
		expect: {
			any: ["fn", "im2"]
		}
	}
});
