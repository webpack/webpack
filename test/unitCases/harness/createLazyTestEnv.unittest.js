"use strict";

const assert = require("assert");
const createLazyTestEnv = require("../../helpers/createLazyTestEnv");

describe("createLazyTestEnv", () => {
	const env = createLazyTestEnv();
	env.it(
		"keeps messages Jest adds after the registration stack is rendered",
		() => {
			const test = global.JEST_STATE_SYMBOL.currentlyRunningTest;
			assert(test);
			/** @type {{ message: string, readonly stack: string }} */
			const asyncError = test.asyncError;
			const stack = asyncError.stack;
			try {
				asyncError.message = 'thrown: "Exceeded timeout of 45 s for a test."';
				expect(asyncError.stack).toContain(asyncError.message);
				expect(asyncError.stack).toContain("createLazyTestEnv.unittest.js");
				asyncError.message = "replacement message";
				expect(asyncError.stack).toContain("replacement message");
				expect(asyncError.stack).not.toContain("Exceeded timeout");
			} finally {
				asyncError.message = "";
			}
			expect(asyncError.stack).toBe(stack);
		}
	);
});
