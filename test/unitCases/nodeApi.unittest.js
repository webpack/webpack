"use strict";

const util = require("util");
const loadWithoutNodeApi = require("../helpers/loadWithoutNodeApi");
const { HAS_NODE_API, getNodeBuiltin } = require("../../lib/util/nodeApi");

describe("nodeApi", () => {
	it("should detect the Node.js API", () => {
		expect(HAS_NODE_API).toBe(true);
	});

	it("should load a built-in through process.getBuiltinModule", () => {
		const getBuiltinModule = process.getBuiltinModule;
		/** @type {string[]} */
		const ids = [];
		Reflect.set(process, "getBuiltinModule", (/** @type {string} */ id) => {
			ids.push(id);
			return util;
		});
		try {
			const load = jest.fn(() => util);
			expect(getNodeBuiltin("util", load)).toBe(util);
			expect(ids).toEqual(["node:util"]);
			expect(load).not.toHaveBeenCalled();
		} finally {
			process.getBuiltinModule = getBuiltinModule;
		}
	});

	it("should call load without process.getBuiltinModule", () => {
		const getBuiltinModule = process.getBuiltinModule;
		Reflect.set(process, "getBuiltinModule", undefined);
		try {
			expect(getNodeBuiltin("util", () => require("util"))).toBe(util);
		} finally {
			process.getBuiltinModule = getBuiltinModule;
		}
	});

	it("should report no Node.js API and load nothing without process.versions.node", () => {
		const nodeApi = loadWithoutNodeApi(() => require("../../lib/util/nodeApi"));
		const load = jest.fn(() => util);
		expect(nodeApi.HAS_NODE_API).toBe(false);
		expect(nodeApi.getNodeBuiltin("util", load)).toBeUndefined();
		expect(load).not.toHaveBeenCalled();
	});
});
