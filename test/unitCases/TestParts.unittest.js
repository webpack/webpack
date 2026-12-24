"use strict";

const {
	claimInPart,
	createClaims,
	removeClaims
} = require("../helpers/testParts");

const CLAIMS_ENV = "TEST_PARTS_CLAIMS";

const globals = /** @type {{ __TEST_PART__?: [number, number] }} */ (global);

describe("testParts", () => {
	const claims = process.env[CLAIMS_ENV];
	const ownPart = globals.__TEST_PART__;

	/**
	 * @param {number} part the part to ask from, of two
	 * @param {string} key the work's name
	 * @returns {boolean} whether that part runs the work
	 */
	const claimFrom = (part, key) => {
		globals.__TEST_PART__ = [part, 2];
		// only a file `PARTED_FILES` lists is split
		const state = jest.spyOn(expect, "getState").mockReturnValue({
			...expect.getState(),
			testPath: "/test/specCases/test262.spectest.js"
		});
		try {
			return claimInPart(key);
		} finally {
			state.mockRestore();
			globals.__TEST_PART__ = ownPart;
		}
	};

	beforeEach(() => {
		createClaims();
	});

	afterEach(() => {
		removeClaims();
		if (claims === undefined) delete process.env[CLAIMS_ENV];
		else process.env[CLAIMS_ENV] = claims;
	});

	it("gives work to the first part that asks", () => {
		expect(claimFrom(2, "a")).toBe(true);
		expect(claimFrom(1, "a")).toBe(false);
		expect(claimFrom(1, "b")).toBe(true);
	});

	it("gives a part its own work again when its file is retried", () => {
		expect(claimFrom(1, "a")).toBe(true);
		expect(claimFrom(1, "a")).toBe(true);
		expect(claimFrom(2, "a")).toBe(false);
	});
});
