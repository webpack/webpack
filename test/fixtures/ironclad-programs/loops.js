"use strict";

/** @import { i32, u32 } from "../../../tooling/ironclad/ironclad" */

/**
 * @param {i32} n which Fibonacci number
 * @returns {i32} the Fibonacci number
 */
function fib(n) {
	let a = 0;
	let b = 1;
	for (let i = 0; i < n; i++) {
		const next = a + b;
		a = b;
		b = next;
	}
	return a;
}

/**
 * @param {i32} n a candidate
 * @returns {boolean} whether it is prime
 */
function isPrime(n) {
	if (n < 2) return false;
	let divisor = 2;
	while (true) {
		if (divisor * divisor > n) break;
		if (n % divisor === 0) return false;
		divisor++;
	}
	return true;
}

/**
 * @param {i32} limit where to stop
 * @returns {i32} the sum of the odd numbers up to it
 */
function sumOdd(limit) {
	let sum = 0;
	let i = 0;
	do {
		i++;
		if (i % 2 === 0) continue;
		sum += i;
	} while (i < limit);
	return sum;
}

/**
 * @param {i32} a a dividend
 * @param {i32} b a divisor
 * @returns {i32} the quotient, truncated as JavaScript's `| 0` does
 */
function quotient(a, b) {
	return (a / b) | 0;
}

/**
 * @param {number} a one number
 * @param {number} b another
 * @returns {number} their mean
 */
function mean(a, b) {
	return a > b ? b + (a - b) / 2 : a + (b - a) / 2;
}

/**
 * @param {i32} value a value
 * @returns {u32} the same bits, unsigned
 */
function unsigned(value) {
	return value >>> 0;
}

/**
 * @param {i32} n an integer
 * @returns {i32} its sign
 */
function sign(n) {
	let i = 0;
	for (i = 0; i < 1; i++);
	if (n > 0) {
		return 1 + 0;
	} else if (n < 0) {
		return -1;
	} else {
		return 1 < 2 ? i - 1 : 5;
	}
}

module.exports = { fib, isPrime, mean, quotient, sign, sumOdd, unsigned };
