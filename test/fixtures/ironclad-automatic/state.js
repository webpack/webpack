"use strict";

// What a program may tell a function by besides what it returns.

let count = 0;

/**
 * @param {number} step how far
 * @returns {number} the module's own count
 */
function counted(step) {
	for (let i = 0; i < step; i++) count++;
	return count;
}

/**
 * @param {number} depth how deep
 * @returns {number} how deep it came
 */
function deep(depth) {
	return depth === 0 ? 0 : 1 + deep(depth - 1);
}

/**
 * @param {number} value a number
 * @returns {number} the first multiple of 8 past it
 */
function aligned(value) {
	let result = Math.floor(value);
	while (result % 8 !== 0) result++;
	return result;
}

/**
 * @param {string} text a text
 * @returns {string} it, between brackets
 */
function bracketed(text) {
	return `[${text.trim()}]`;
}

/**
 * @param {string} text a text
 * @returns {number} the numbers in it, added
 */
function added(text) {
	let total = 0;
	for (let i = 0; i < text.length; i++) total += parseInt(text.charAt(i), 10);
	return total;
}

/**
 * @param {number} value a number
 * @returns {number} twice that
 */
function replaced(value) {
	let result = 0;
	for (let i = 0; i < 2; i++) result += value;
	return result;
}

/**
 * @param {number} value a number
 * @returns {number} what `replaced` gives now
 */
function viaReplaced(value) {
	let result = 0;
	for (let i = 0; i < 2; i++) result = replaced(value);
	return result;
}

/**
 * @param {number} first a number
 * @returns {number} how many it was given
 */
function counting(first) {
	for (let i = 0; i < 1; i++) first = 1;
	return arguments.length;
}

exports.countsInItsModule = () => {
	const before = count;
	counted(2);
	count += 10;
	return counted(1) - before;
};
exports.runsOutOfStack = () => {
	try {
		return deep(1e7);
	} catch (err) {
		return [err.name, deep(100)];
	}
};
exports.callsWhatMathHasNow = () => {
	const { floor } = Math;
	const before = aligned(9.5);
	Math.floor = () => 24;
	const during = aligned(9.5);
	Math.floor = floor;
	return [before, during, aligned(9.5)];
};
exports.callsWhatStringsHaveNow = () => {
	const { trim } = String.prototype;
	const results = [bracketed(" a ")];
	// eslint-disable-next-line no-extend-native
	String.prototype.trim = function shout() {
		return `${this}!`;
	};
	results.push(bracketed(" a "));
	// eslint-disable-next-line no-extend-native
	Object.defineProperty(String.prototype, "trim", {
		get: () => () => "got",
		configurable: true
	});
	results.push(bracketed(" a "));
	delete String.prototype.trim;
	try {
		results.push(bracketed(" a "));
	} catch (err) {
		results.push(err.name);
	}
	// eslint-disable-next-line no-extend-native
	Object.defineProperty(String.prototype, "trim", {
		value: trim,
		configurable: true,
		writable: true
	});
	return [...results, bracketed(" a ")];
};
exports.callsWhatTheGlobalObjectHasNow = () => {
	const { parseInt: own } = globalThis;
	const before = added("123");
	globalThis.parseInt = () => 5;
	const during = added("123");
	globalThis.parseInt = own;
	return [before, during, added("123")];
};
exports.callsAFunctionGivenAnother = () => {
	const own = replaced;
	const before = viaReplaced(4);
	// eslint-disable-next-line no-func-assign
	replaced = () => -1;
	const during = viaReplaced(4);
	// eslint-disable-next-line no-func-assign
	replaced = own;
	return [before, during, viaReplaced(4)];
};
exports.keepsWhatAFunctionIs = () => {
	const made = new aligned(3);
	aligned.own = 1;
	return [
		aligned.name,
		aligned.length,
		made instanceof aligned,
		aligned.own,
		aligned.call({ a: 1 }, 3),
		aligned.apply(null, [3, 4]),
		aligned.bind(null, 17)(),
		[1, 9, 17].map(aligned),
		aligned === exports.aligned,
		Object.getOwnPropertyNames(bracketed)
	];
};
exports.countsItsArguments = () => counting(1, 2, 3);
Object.defineProperty(exports, "aligned", { value: aligned });
