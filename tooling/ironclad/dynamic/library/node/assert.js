/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `assert`: what must hold, or throws an `AssertionError`. Its generated
 * messages show both values, without marking the lines that differ.
 */

const { isDeepEqual, isDeepStrictEqual } = require("./equals");
const { checkFunction, makeError, wrongType } = require("./errors");
const { inspect } = require("./inspect");

/** @type {Record<string, string>} */
const TITLES = {
	deepEqual: "Expected values to be loosely deep-equal:",
	deepStrictEqual: "Expected values to be strictly deep-equal:",
	equal: "Expected values to be loosely equal:",
	notDeepEqual: 'Expected "actual" not to be loosely deep-equal to:',
	notDeepStrictEqual: 'Expected "actual" not to be strictly deep-equal to:',
	notEqual: 'Expected "actual" to be loosely unequal to:',
	notStrictEqual: 'Expected "actual" to be strictly unequal to:',
	strictEqual: "Expected values to be strictly equal:"
};

const show = (/** @type {unknown} */ value) =>
	inspect(value, {
		depth: 1000,
		maxArrayLength: Infinity,
		compact: false,
		sorted: true,
		getters: true
	});

/**
 * @param {{ actual?: unknown, expected?: unknown, operator?: string, message?: unknown }} options what was compared, how, and what the program says of it
 * @returns {string} what is said of it
 */
const messageOf = ({ actual, expected, operator, message }) => {
	const title =
		message === undefined || message === null
			? TITLES[operator]
			: String(message);
	if (title === undefined) return "Failed";
	if (operator === "equal" || operator === "notEqual") {
		return `${inspect(actual)} ${operator === "equal" ? "==" : "!="} ${inspect(expected)}`;
	}
	if (operator.startsWith("not")) {
		const shown = show(actual);
		return shown.includes("\n")
			? `${title}\n\n${shown}\n`
			: `${title} ${shown}`;
	}
	const first = show(actual);
	const second = show(expected);
	if (
		!first.includes("\n") &&
		!second.includes("\n") &&
		(typeof actual !== "object" || actual === null) &&
		(typeof expected !== "object" || expected === null)
	) {
		return `${title}\n\n${first} !== ${second}\n`;
	}
	const mark = (/** @type {string} */ text, /** @type {string} */ sign) =>
		text
			.split("\n")
			.map((line) => `${sign} ${line}`)
			.join("\n");
	return `${title}\n+ actual - expected\n\n${mark(first, "+")}\n${mark(second, "-")}\n`;
};

class AssertionError extends Error {
	constructor(options) {
		if (options === null || typeof options !== "object") {
			throw wrongType("options", "object", options);
		}
		const { message, actual, expected, operator } = options;
		super(
			message !== undefined &&
				message !== null &&
				operator !== "strictEqual" &&
				operator !== "deepStrictEqual"
				? String(message)
				: messageOf(options)
		);
		this.generatedMessage = !message;
		this.code = "ERR_ASSERTION";
		this.actual = actual;
		this.expected = expected;
		this.operator = operator;
		Object.defineProperty(this, "name", {
			value: "AssertionError",
			enumerable: false,
			writable: true,
			configurable: true
		});
	}
}

/**
 * @param {{ actual: unknown, expected: unknown, message: unknown, operator: string }} options what failed
 * @returns {never} it throws
 */
const failWith = (options) => {
	if (options.message instanceof Error) throw options.message;
	throw new AssertionError(options);
};

/**
 * @param {string} operator an assertion's name
 * @param {(actual: unknown, expected: unknown) => boolean} holds whether it does
 * @returns {(actual: unknown, expected: unknown, message?: unknown) => void} the assertion
 */
const comparison = (operator, holds) =>
	function (actual, expected, message) {
		if (arguments.length < 2) {
			throw makeError(
				TypeError,
				"ERR_MISSING_ARGS",
				'The "actual" and "expected" arguments must be specified'
			);
		}
		if (!holds(actual, expected)) {
			failWith({ actual, expected, message, operator });
		}
	};

/**
 * @param {unknown} first any value
 * @param {unknown} second another
 * @returns {boolean} whether `==` holds them equal
 */
const looselyEquals = (first, second) =>
	// eslint-disable-next-line eqeqeq
	first == second;

/**
 * @param {unknown[]} args what `assert` was given
 * @returns {void}
 */
const checkOk = (...args) => {
	const [value, message] = args;
	if (value) return;
	failWith({
		actual: value,
		expected: true,
		message:
			args.length === 0
				? "No value argument passed to `assert.ok()`"
				: message === undefined || message === null
					? "The expression evaluated to a falsy value"
					: message,
		operator: "=="
	});
};

/**
 * @param {unknown} error what was thrown
 * @param {unknown} expected what should have been: a class, a pattern, a check or properties
 * @param {unknown} message what is said when it is not
 * @param {string} operator the assertion's name
 * @returns {void}
 */
const checkThrown = (error, expected, message, operator) => {
	if (expected === undefined) return;
	const refuse = (/** @type {string} */ reason) => {
		failWith({
			actual: error,
			expected,
			message: message === undefined ? reason : message,
			operator
		});
	};
	if (typeof expected === "function") {
		if (expected.prototype !== undefined && error instanceof expected) return;
		if (Object.prototype.isPrototypeOf.call(Error, expected)) {
			refuse(
				`The error is expected to be an instance of "${expected.name}". Received ${
					error instanceof Error
						? `"${error.constructor.name}"\n\nError message:\n\n${error.message}`
						: `"${inspect(error, { depth: -1 })}"`
				}`
			);
		}
		if (expected.call({}, error) !== true) {
			refuse(
				`The ${expected.name ? `"${expected.name}" ` : ""}validation function is expected to return "true". Received ${inspect(expected.call({}, error))}\n\nCaught error:\n\n${error}`
			);
		}
		return;
	}
	if (expected instanceof RegExp) {
		if (!expected.test(String(error))) {
			refuse(
				`The input did not match the regular expression ${inspect(expected)}. Input:\n\n${inspect(String(error))}\n`
			);
		}
		return;
	}
	const keys = Object.keys(expected);
	if (expected instanceof Error) keys.push("name", "message");
	for (const key of keys) {
		const isMatched =
			typeof error[key] === "string" && expected[key] instanceof RegExp
				? expected[key].test(error[key])
				: key in error && isDeepStrictEqual(error[key], expected[key]);
		if (!isMatched) {
			refuse(
				messageOf({ actual: error, expected, operator: "deepStrictEqual" })
			);
		}
	}
};

/**
 * @param {string} operator `throws` or `rejects`
 * @param {unknown} expected what was to be thrown
 * @param {unknown} message what is said when nothing was
 * @returns {never} it throws
 */
const failMissing = (operator, expected, message) => {
	const text = typeof expected === "string" ? expected : message;
	const name =
		expected && typeof expected !== "string" && expected.name
			? ` (${expected.name})`
			: "";
	return failWith({
		actual: undefined,
		expected: typeof expected === "string" ? undefined : expected,
		message: `Missing expected ${operator === "rejects" ? "rejection" : "exception"}${name}${text ? `: ${text}` : "."}`,
		operator
	});
};

/**
 * @param {unknown} source a promise, or a function that returns one
 * @returns {Promise<unknown>} the promise
 */
const promiseOf = (source) => {
	const promise = typeof source === "function" ? source() : source;
	if (
		promise === null ||
		typeof promise !== "object" ||
		typeof promise.then !== "function"
	) {
		throw wrongType("promiseFn", ["function", "Promise"], source);
	}
	return promise;
};

const assert = Object.assign(
	(/** @type {unknown[]} */ ...args) => checkOk(...args),
	{
		AssertionError,
		ok: checkOk,
		fail: (/** @type {unknown} */ message) => {
			failWith({
				actual: undefined,
				expected: undefined,
				message: message === undefined ? "Failed" : message,
				operator: "fail"
			});
		},
		equal: comparison(
			"equal",
			(first, second) =>
				looselyEquals(first, second) ||
				(Number.isNaN(first) && Number.isNaN(second))
		),
		notEqual: comparison(
			"notEqual",
			(first, second) =>
				!looselyEquals(first, second) &&
				!(Number.isNaN(first) && Number.isNaN(second))
		),
		deepEqual: comparison("deepEqual", isDeepEqual),
		notDeepEqual: comparison(
			"notDeepEqual",
			(first, second) => !isDeepEqual(first, second)
		),
		deepStrictEqual: comparison("deepStrictEqual", isDeepStrictEqual),
		notDeepStrictEqual: comparison(
			"notDeepStrictEqual",
			(first, second) => !isDeepStrictEqual(first, second)
		),
		strictEqual: comparison("strictEqual", Object.is),
		notStrictEqual: comparison(
			"notStrictEqual",
			(first, second) => !Object.is(first, second)
		),
		match: (
			/** @type {string} */ text,
			/** @type {RegExp} */ pattern,
			/** @type {unknown} */ message
		) => {
			if (typeof text === "string" && pattern.test(text)) return;
			failWith({
				actual: text,
				expected: pattern,
				message:
					message === undefined
						? `The input did not match the regular expression ${inspect(pattern)}. Input:\n\n${inspect(text)}\n`
						: message,
				operator: "match"
			});
		},
		doesNotMatch: (
			/** @type {string} */ text,
			/** @type {RegExp} */ pattern,
			/** @type {unknown} */ message
		) => {
			if (typeof text === "string" && !pattern.test(text)) return;
			failWith({
				actual: text,
				expected: pattern,
				message:
					message === undefined
						? `The input was expected to not match the regular expression ${inspect(pattern)}. Input:\n\n${inspect(text)}\n`
						: message,
				operator: "doesNotMatch"
			});
		},
		throws: (
			/** @type {Function} */ run,
			/** @type {unknown} */ expected,
			/** @type {unknown} */ message
		) => {
			checkFunction(run, "fn");
			let error;
			try {
				run();
			} catch (err) {
				error = { thrown: err };
			}
			if (error === undefined) failMissing("throws", expected, message);
			if (typeof expected !== "string") {
				checkThrown(error.thrown, expected, message, "throws");
			}
		},
		doesNotThrow: (
			/** @type {Function} */ run,
			/** @type {unknown} */ expected,
			/** @type {unknown} */ message
		) => {
			checkFunction(run, "fn");
			try {
				run();
			} catch (err) {
				const text = typeof expected === "string" ? expected : message;
				failWith({
					actual: err,
					expected,
					message: `Got unwanted exception${text ? `: ${text}` : "."}\nActual message: "${err && err.message}"`,
					operator: "doesNotThrow"
				});
			}
		},
		rejects: async (
			/** @type {unknown} */ source,
			/** @type {unknown} */ expected,
			/** @type {unknown} */ message
		) => {
			let error;
			try {
				await promiseOf(source);
			} catch (err) {
				error = { thrown: err };
			}
			if (error === undefined) failMissing("rejects", expected, message);
			if (typeof expected !== "string") {
				checkThrown(error.thrown, expected, message, "rejects");
			}
		},
		doesNotReject: async (
			/** @type {unknown} */ source,
			/** @type {unknown} */ expected,
			/** @type {unknown} */ message
		) => {
			try {
				await promiseOf(source);
			} catch (err) {
				const text = typeof expected === "string" ? expected : message;
				failWith({
					actual: err,
					expected,
					message: `Got unwanted rejection${text ? `: ${text}` : "."}\nActual message: "${err && err.message}"`,
					operator: "doesNotReject"
				});
			}
		},
		ifError: (/** @type {unknown} */ error) => {
			if (error === null || error === undefined) return;
			const shown =
				typeof error === "object" && typeof error.message === "string"
					? error.message.length === 0 && error.constructor
						? error.constructor.name
						: error.message
					: inspect(error);
			failWith({
				actual: error,
				expected: null,
				message: `ifError got unwanted exception: ${shown}`,
				operator: "ifError"
			});
		}
	}
);

const strict = Object.assign(
	(/** @type {unknown[]} */ ...args) => checkOk(...args),
	assert,
	{
		equal: assert.strictEqual,
		deepEqual: assert.deepStrictEqual,
		notEqual: assert.notStrictEqual,
		notDeepEqual: assert.notDeepStrictEqual
	}
);
assert.strict = strict;
strict.strict = strict;

module.exports = assert;
