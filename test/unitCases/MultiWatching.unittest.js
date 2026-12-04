"use strict";

const SyncHook = require("tapable").SyncHook;
const MultiWatching = require("../../lib/watch/MultiWatching");

/** @import Watching from "../../lib/watch/Watching" */
/** @import MultiCompiler from "../../lib/MultiCompiler" */

/**
 * @returns {Watching} watching
 */
const createWatching = () => {
	/** @type {Pick<Watching, "invalidate" | "suspend" | "resume" | "close">} */
	const watching = {
		invalidate: jest.fn(),
		suspend: jest.fn(),
		resume: jest.fn(),
		close: jest.fn()
	};
	// MultiWatching only calls these
	return /** @type {Watching} */ (watching);
};

/**
 * @returns {MultiCompiler} compiler
 */
const createCompiler = () => {
	const compiler = {
		hooks: {
			watchClose: new SyncHook([])
		}
	};
	return /** @type {MultiCompiler} */ (compiler);
};

describe("MultiWatching", () => {
	/** @type {Watching[]} */
	let watchings;
	/** @type {MultiCompiler} */
	let compiler;
	/** @type {MultiWatching} */
	let myMultiWatching;

	beforeEach(() => {
		watchings = [createWatching(), createWatching()];
		compiler = createCompiler();
		myMultiWatching = new MultiWatching(watchings, compiler);
	});

	describe("invalidate", () => {
		beforeEach(() => {
			myMultiWatching.invalidate();
		});

		it("invalidates each watching", () => {
			expect(watchings[0].invalidate).toHaveBeenCalledTimes(1);
			expect(watchings[1].invalidate).toHaveBeenCalledTimes(1);
		});
	});

	describe("suspend", () => {
		it("suspends each watching", () => {
			myMultiWatching.suspend();
			expect(watchings[0].suspend).toHaveBeenCalledTimes(1);
			expect(watchings[1].suspend).toHaveBeenCalledTimes(1);
		});

		it("resume each watching", () => {
			myMultiWatching.resume();
			expect(watchings[0].resume).toHaveBeenCalledTimes(1);
			expect(watchings[1].resume).toHaveBeenCalledTimes(1);
		});
	});

	describe("close", () => {
		/** @type {jest.Mock} */
		let callback;
		const callClosedFinishedCallback = (/** @type {Watching} */ watching) => {
			/** @type {jest.Mock} */ (watching.close).mock.calls[0][0]();
		};

		beforeEach(() => {
			callback = jest.fn();
			myMultiWatching.close(callback);
		});

		it("closes each watching", () => {
			expect(watchings[0].close).toHaveBeenCalledTimes(1);
			expect(watchings[1].close).toHaveBeenCalledTimes(1);
		});

		it("calls callback after each watching has closed", () => {
			callClosedFinishedCallback(watchings[0]);
			callClosedFinishedCallback(watchings[1]);
			expect(callback).toHaveBeenCalledTimes(1);
		});
	});
});
