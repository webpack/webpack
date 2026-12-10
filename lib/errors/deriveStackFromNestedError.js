/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { ErrorWithHideStack } from "./ModuleBuildError.js" */
/** @import WebpackError from "./WebpackError.js" */

/**
 * Returns the nested error's stack without its leading "Name: message" line.
 * @param {ErrorWithHideStack} nestedError the wrapped error
 * @returns {string | undefined} frames of the nested stack
 */
const getNestedFrames = (nestedError) => {
	const stack = nestedError.stack;
	if (!stack) return undefined;
	const firstLineEnd = stack.indexOf("\n");
	return firstLineEnd === -1 ? "" : stack.slice(firstLineEnd + 1);
};

/** @typedef {{ nestedError: ErrorWithHideStack | undefined, computed: boolean, details: string | undefined }} LazyDetails */

/** @type {WeakMap<WebpackError, LazyDetails>} */
const lazyDetails = new WeakMap();

// One getter and setter for every error: V8 keys the hidden class transition of
// an accessor by its functions, so a closure per error would leave all errors
// but the first in dictionary mode
/** @type {PropertyDescriptor} */
const DETAILS = {
	configurable: true,
	enumerable: true,
	get() {
		const state = /** @type {LazyDetails} */ (
			lazyDetails.get(/** @type {WebpackError} */ (this))
		);
		if (!state.computed) {
			state.computed = true;
			state.details = getNestedFrames(
				/** @type {ErrorWithHideStack} */ (state.nestedError)
			);
			// The wrapped error is not needed anymore
			state.nestedError = undefined;
		}
		return state.details;
	},
	set(/** @type {string | undefined} */ value) {
		const state = /** @type {LazyDetails} */ (
			lazyDetails.get(/** @type {WebpackError} */ (this))
		);
		state.computed = true;
		state.details = value;
		state.nestedError = undefined;
	}
};

/**
 * Defines `details` of a diagnostic that wraps `nestedError` as the frames of
 * the nested stack, derived when first read. V8 formats a stack trace only when
 * it is read, and a diagnostic is normally printed without one (stats needs
 * `errorDetails` or `errorStack` for that): a build with thousands of
 * dependency warnings would otherwise spend a large share of its time
 * formatting stacks that nothing ever reads.
 *
 * Called by the `WebpackError` constructor before `details` exists: an accessor
 * defined from the start, with functions shared by all errors, keeps the error
 * in V8's fast mode, while turning a data property into one switches it to
 * dictionary mode.
 * @param {WebpackError} error the wrapping diagnostic
 * @param {ErrorWithHideStack | undefined} nestedError the wrapped error
 * @returns {void}
 */
const defineLazyDetails = (error, nestedError) => {
	lazyDetails.set(error, {
		nestedError,
		// Without a nested error (as when deserializing), or for a `hideStack`
		// one, there is nothing to derive: `details` is just stored
		computed: !nestedError || Boolean(nestedError.hideStack),
		details: undefined
	});
	Object.defineProperty(error, "details", DETAILS);
};


/**
 * For a `hideStack` nested error, prepends its frames to the own `stack` of
 * the diagnostic, when first read. Called by the subclass once it has set its
 * `name`: older engines format the header of the own stack when its
 * descriptor is read. Redefining `stack` switches the error to dictionary
 * mode, but no lazy alternative exists, and deriving it eagerly would format
 * every such stack; these errors are rare.
 * @param {WebpackError} error the wrapping diagnostic
 * @param {ErrorWithHideStack | undefined} nestedError the wrapped error
 * @returns {void}
 */
const deriveStackFromNestedError = (error, nestedError) => {
	if (nestedError && nestedError.hideStack) {
		// the frames are hidden, but they are still prepended to the own stack
		const ownStack =
			/** @type {PropertyDescriptor} */
			(Object.getOwnPropertyDescriptor(error, "stack"));
		/** @type {string | undefined} */
		let stack;
		let stackComputed = false;
		Object.defineProperty(error, "stack", {
			configurable: true,
			enumerable: false,
			get() {
				if (!stackComputed) {
					stackComputed = true;
					/** @type {string | undefined} */
					const own = ownStack.get ? ownStack.get.call(error) : ownStack.value;
					const frames = getNestedFrames(nestedError);
					stack = frames === undefined ? own : `${frames}\n\n${own}`;
					// older V8 replaces the own `stack` accessor when it is first read
					Object.defineProperty(error, "stack", {
						configurable: true,
						enumerable: false,
						writable: true,
						value: stack
					});
				}
				return stack;
			},
			set(/** @type {string | undefined} */ value) {
				stackComputed = true;
				stack = value;
			}
		});
	}
};

module.exports = deriveStackFromNestedError;
module.exports.defineLazyDetails = defineLazyDetails;
