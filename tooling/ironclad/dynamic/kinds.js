/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Takes out of the runtime what only values of a kind need that the program has
 * no way to make: `a + b` adds two big integers too, but only a program with
 * one somewhere ever does.
 */

/** @import { Binaryen } from "./emit.js" */
/** @typedef {import("binaryen").default.Module} BinaryenModule */

/**
 * A kind of value, or an operator, that a program may do without.
 * @typedef {object} Kind
 * @property {string} name what it is
 * @property {string[]} makers the functions of the runtime that first make one: what the program, the library or a strict file calls
 * @property {string[]} names the names that bring one, of globals and of methods
 * @property {string[]} places the intrinsics only such a value needs
 * @property {RegExp} only the functions of the runtime that are given nothing else
 * @property {Record<string, "no" | "number">} answers what the functions answer that are asked of any value: that it is none, or the number it is
 * @property {string[]} exports what the host calls for one
 */

// The methods of a `DataView` that give one.
const BIG_READERS = ["getBigInt64", "getBigUint64"];

/** @type {Kind[]} */
const VALUE_KINDS = [
	{
		name: "bigint",
		makers: ["bigIntOfNumber", "bigIntOfText", "bigIntOfWord", "toBigInt"],
		names: ["BigInt", "BigInt64Array", "BigUint64Array", ...BIG_READERS],
		places: ["BIGINT_PROTOTYPE"],
		only: /^bigints\.js:|^cells\.js:sameBigInt$|^buffers\.js:toBigInt$/,
		answers: { "operators.js:isBigInt": "no" },
		exports: ["bigIntOfText"]
	},
	{
		name: "view",
		makers: ["newBytes", "setView"],
		names: [],
		places: [],
		only: /^buffers\.js:/,
		// `f64.reinterpret_i64` gives a NaN for a value that is no number.
		answers: {
			"buffers.js:isView": "no",
			"buffers.js:indexOfKey": "number"
		},
		exports: [
			"bufferLength",
			"bytesOf",
			"newBytes",
			"setView",
			"viewLength",
			"viewOffset"
		]
	},
	{
		name: "instance",
		makers: [],
		names: [],
		places: [],
		only: /^instances\.js:(?:failField|readField|writeField)$/,
		answers: {},
		exports: []
	},
	{
		name: "power",
		makers: ["pow", "**"],
		names: [],
		places: [],
		only: /^math\.js:pow$/,
		answers: {},
		exports: []
	}
];

// The files of the runtime, which call those functions for what they are given.
const RUNTIME_FUNCTION =
	/^(?:arrays|bigints|buffers|cells|collections|compare|encodings|json|math|objects|operators|quick|regexp-matcher|regexp-results|regexps|runtime|texts|unicode)\.js:/;

/**
 * Finds what the code of strict files, and what was written to call it, asks of
 * the runtime.
 * @param {string} text the runtime with that code, as text
 * @returns {Set<string>} the functions of the runtime it calls, by their own names
 */
const callsAcross = (text) => {
	/** @type {Set<string>} */
	const calls = new Set();
	let isOutside = false;
	for (const line of text.split("\n")) {
		const head = /^ \((func )?\$?([^\s()]*)/.exec(line);
		if (head !== null) {
			isOutside = head[1] !== undefined && !RUNTIME_FUNCTION.test(head[2]);
		}
		if (!isOutside) continue;
		const called = /\((?:return_)?call \$([\w.-]+\.js):([^\s()]+)/.exec(line);
		if (called !== null) calls.add(called[2]).add(`${called[1]}:`);
	}
	return calls;
};

/**
 * @param {Set<string>} calls the functions of the runtime, and the operators, something outside of it uses
 * @param {(name: string) => boolean} isNamed whether something asks for a name
 * @param {boolean} hasStrict whether strict files are linked too
 * @returns {Kind[]} the kinds no value of the program is of
 */
const missingKinds = (calls, isNamed, hasStrict) =>
	VALUE_KINDS.filter(({ name, makers, names }) => {
		if (name === "instance") return !hasStrict;
		// What strict code lends may be a view.
		if (name === "view" && calls.has("instances.js:")) return false;
		return makers.every((maker) => !calls.has(maker)) && !names.some(isNamed);
	});

/**
 * Empties the functions of some kinds.
 * @param {BinaryenModule} module the runtime, not optimized yet
 * @param {Binaryen} binaryen Binaryen
 * @param {Kind[]} missing the kinds
 * @returns {Set<string>} the exports that are of no use then
 */
const dropKinds = (module, binaryen, missing) => {
	/** @type {Set<string>} */
	const dropped = new Set(missing.flatMap((kind) => kind.exports));
	/** @type {{ name: string, answer: string | undefined }[]} */
	const found = [];
	for (let i = 0; i < module.getNumFunctions(); i++) {
		const { name } = binaryen.getFunctionInfo(module.getFunctionByIndex(i));
		const kind = missing.find(
			({ answers, only }) => answers[name] !== undefined || only.test(name)
		);
		if (kind !== undefined) found.push({ name, answer: kind.answers[name] });
	}
	for (const { name, answer } of found) {
		const { params, results } = binaryen.getFunctionInfo(
			module.getFunction(name)
		);
		module.removeFunction(name);
		module.addFunction(
			name,
			params,
			results,
			[],
			answer === "no"
				? module.i32.const(0)
				: answer === "number"
					? module.f64.reinterpret(module.local.get(0, binaryen.i64))
					: module.unreachable()
		);
	}
	return dropped;
};

module.exports = {
	BIG_READERS,
	VALUE_KINDS,
	callsAcross,
	dropKinds,
	missingKinds
};
