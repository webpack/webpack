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
 * Defines `details` of a diagnostic as the frames of `nestedError`, formatted
 * only when read. Must run before `details` exists, as in the `WebpackError`
 * constructor: an accessor replacing a data property means dictionary mode.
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
 * For a `hideStack` nested error, prepends its frames to the diagnostic's own
 * `stack` when first read. Must run after the subclass sets `name`, which older
 * engines put in the stack header as soon as the stack descriptor is read.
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

/**
 * Gives the wrapping diagnostic the wrapped one's webpack code when both are of the same kind.
 * A wrapper only says where a diagnostic was reported, so the wrapped code is the more specific one.
 * @param {WebpackError} error the wrapping diagnostic, its own code already set
 * @param {string | Error | undefined} nestedError the wrapped error
 * @returns {void}
 */
const inheritNestedErrorCode = (error, nestedError) => {
	if (!nestedError || typeof nestedError === "string") return;
	const { code } = /** @type {WebpackError} */ (nestedError);
	if (typeof code !== "string") return;
	const kind = /** @type {string} */ (error.code).startsWith("WARN_")
		? "WARN_WEBPACK_"
		: "ERR_WEBPACK_";
	if (code.startsWith(kind)) error.code = code;
};

module.exports.defineLazyDetails = defineLazyDetails;
module.exports.deriveStackFromNestedError = deriveStackFromNestedError;
module.exports.inheritNestedErrorCode = inheritNestedErrorCode;
