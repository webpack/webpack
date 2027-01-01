"use strict";

const { closePages } = require("./pageTimers");

/** @import { Circus } from "@jest/types" */

/** @typedef {jest.ProvidesHookCallback} TestFn */
/**
 * What a test or hook taking `done` is called with here: a plain callback
 * that forwards to jest's `done`.
 * @typedef {(...args: Parameters<jest.DoneCallback>) => void} DoneFn
 */

/**
 * @param {string=} stack rendered registration stack
 * @returns {{ message: string, readonly stack: string }} error without the original context
 */
const createAsyncError = (stack = "") => ({
	message: "",
	get stack() {
		// Legacy Jest adds timeout and non-Error rejection messages after the run.
		return this.message
			? `Error: ${this.message}${stack.replace(/^[^\n]*/, "")}`
			: stack;
	}
});

module.exports = (globalTimeout = 2000, nameSuffix = "") => {
	const state = global.JEST_STATE_SYMBOL;
	/** @type {Circus.DescribeBlock} */
	let currentDescribeBlock;
	/** @type {Circus.TestEntry | null | undefined} */
	let currentlyRunningTest;
	let runTests = -1;
	/** @type {(() => void)[]} */
	const disposables = [];

	// this function allows to release memory in fn context
	// manually, usually after the suite has been run.
	/**
	 * @param {TestFn} fn test or hook function
	 * @param {boolean=} isTest whether this wraps a test (vs a hook)
	 * @returns {TestFn} wrapped function
	 */
	const createDisposableFn = (fn, isTest) => {
		/** @type {TestFn | null} */
		let f = fn;
		const rfn =
			f.length >= 1
				? (/** @type {jest.DoneCallback} */ done) => {
						/** @type {(done: DoneFn) => void} */
						(f)((...args) => {
							if (isTest) runTests++;
							done(...args);
						});
					}
				: () => {
						const r = /** @type {() => ReturnType<TestFn>} */ (f)();
						if (isTest) runTests++;
						return r;
					};
		disposables.push(() => {
			f = null;
		});
		return rfn;
	};

	describe(
		nameSuffix ? `exported tests ${nameSuffix}` : "exported tests",
		() => {
			// this must have a child to be handled correctly
			it("should run the exported tests", () => {
				runTests++;
			});
			afterAll((done) => {
				closePages();
				for (const dispose of disposables) {
					dispose();
				}
				done();
			});
			currentDescribeBlock = state.currentDescribeBlock;
			currentlyRunningTest = state.currentlyRunningTest;
		}
	);
	let numberOfTests = 0;
	/**
	 * @param {() => void} fn function to run inside the exported suite scope
	 * @returns {void}
	 */
	const inSuite = (fn) => {
		const {
			currentDescribeBlock: oldCurrentDescribeBlock,
			currentlyRunningTest: oldCurrentlyRunningTest,
			hasStarted: oldHasStarted
		} = state;
		state.currentDescribeBlock = currentDescribeBlock;
		state.currentlyRunningTest = currentlyRunningTest;
		state.hasStarted = false;
		try {
			fn();
		} catch (err) {
			/* eslint-disable no-unused-expressions */
			// avoid leaking memory
			/** @type {Error} */
			(err).stack;
			/* eslint-enable no-unused-expressions */
			throw err;
		}
		state.currentDescribeBlock = oldCurrentDescribeBlock;
		state.currentlyRunningTest = oldCurrentlyRunningTest;
		state.hasStarted = oldHasStarted;
	};
	/**
	 * @param {Circus.TestEntry | Circus.Hook} block test or hook entry
	 * @returns {void}
	 */
	const fixAsyncError = (block) => {
		// By default jest leaks memory as it stores asyncError
		// for each "it" call to track the origin test suite
		// We want to evaluate this early here to avoid leaking memory
		/** @type {string | undefined} */
		const stack = block.asyncError.stack;
		// Bun can return only an error header for Jest's registration.
		// Capture this caller before the registration scope exits.
		block.asyncError = createAsyncError(
			/\n\s+at /.test(stack || "")
				? stack
				: new Error("Test registration").stack
		);
	};
	return {
		/**
		 * @param {number} time time
		 */
		setDefaultTimeout(time) {
			globalTimeout = time;
		},
		getNumberOfTests() {
			return numberOfTests;
		},
		/**
		 * @param {string} name test name
		 * @param {jest.ProvidesCallback=} fn test function
		 * @param {number=} timeout timeout
		 * @returns {void}
		 */
		it(name, fn, timeout) {
			numberOfTests++;
			if (runTests >= numberOfTests) throw new Error("it called too late");
			const wrapped = fn && createDisposableFn(fn, true);
			inSuite(() => {
				it(name, wrapped, timeout || globalTimeout);
				fixAsyncError(
					currentDescribeBlock.tests[currentDescribeBlock.tests.length - 1]
				);
			});
		},
		/**
		 * @param {TestFn} fn hook function
		 * @param {number=} timeout timeout
		 * @returns {void}
		 */
		beforeEach(fn, timeout) {
			if (runTests >= numberOfTests) {
				throw new Error("beforeEach called too late");
			}
			const wrapped = createDisposableFn(fn);
			inSuite(() => {
				beforeEach(wrapped, timeout);
				fixAsyncError(
					currentDescribeBlock.hooks[currentDescribeBlock.hooks.length - 1]
				);
			});
		},
		/**
		 * @param {TestFn} fn hook function
		 * @param {number=} timeout timeout
		 * @returns {void}
		 */
		afterEach(fn, timeout) {
			if (runTests >= numberOfTests) {
				throw new Error("afterEach called too late");
			}
			const wrapped = createDisposableFn(fn);
			inSuite(() => {
				afterEach(wrapped, timeout);
				fixAsyncError(
					currentDescribeBlock.hooks[currentDescribeBlock.hooks.length - 1]
				);
			});
		}
	};
};
