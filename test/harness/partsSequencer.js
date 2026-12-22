/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { Test } from "@jest/test-result" */

const path = require("path");
const { isPartedFile } = require("../helpers/testParts");

// Jest's own sequencer, from the `jest-cli` that runs, so its version follows.
/** @type {typeof import("@jest/test-sequencer").default} */
const Sequencer = require(
	require.resolve("@jest/test-sequencer", {
		paths: [path.dirname(require.resolve("jest-cli/package.json"))]
	})
).default;

/**
 * Orders the test files as Jest does, after dropping from parts 2 to n every
 * file that doesn't split its work, which part 1 runs whole.
 */
class PartsSequencer extends Sequencer {
	/**
	 * @param {Test[]} tests the test files of every part
	 * @returns {Test[] | Promise<Test[]>} the ones to run, in Jest's order
	 */
	sort(tests) {
		return super.sort(
			tests.filter((test) => {
				const part = /** @type {[number, number] | undefined} */ (
					test.context.config.globals.__TEST_PART__
				);
				return !part || part[0] === 1 || isPartedFile(test.path);
			})
		);
	}
}

module.exports = PartsSequencer;
