/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Generators and the iterators of the built-ins.
 */

const { defineMethods } = require("./define");
const { TypeError } = require("./errors");

const CLASS_GENERATOR = 30;
const CLASS_ARRAY_ITERATOR = 31;

const iteratorPrototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
defineMethods(iteratorPrototype, {
	[runtime.SYMBOL_ITERATOR()]() {
		return this;
	}
});

const generatorPrototype = runtime.newObject(iteratorPrototype, 0);

// A generator's data is its coroutine; its second slot what it is doing:
// `0` not started, `1` stopped, `2` running, `3` done.
/**
 * @param {object} generator a generator
 * @param {number} mode `0` for `next`, `1` for `throw`, `2` for `return`
 * @param {unknown} value what it is given
 * @returns {object} the iterator's result
 */
const run = (generator, mode, value) => {
	if (runtime.classOf(generator) !== CLASS_GENERATOR) {
		throw new TypeError("next method called on incompatible receiver");
	}
	const status = runtime.extraOf(generator);
	if (status === 2) throw new TypeError("Generator is already running");
	if (status === 3 || (status === 0 && mode !== 0)) {
		runtime.setExtra(generator, 3);
		if (mode === 1) throw value;
		return { value: mode === 2 ? value : undefined, done: true };
	}
	const state = runtime.dataOf(generator);
	runtime.setExtra(generator, 2);
	let result;
	try {
		result = runtime.resume(state, mode, value);
	} catch (error) {
		runtime.setExtra(generator, 3);
		throw error;
	}
	const stop = runtime.stopOf(state);
	runtime.setExtra(generator, stop === 0 ? 3 : 1);
	// Another iterator's result is handed on as it is.
	return stop === 4 ? result : { value: result, done: stop === 0 };
};

defineMethods(generatorPrototype, {
	next(value) {
		return run(this, 0, value);
	},
	return(value) {
		return run(this, 2, value);
	},
	throw(value) {
		return run(this, 1, value);
	}
});

runtime.START_GENERATOR((state) => {
	runtime.resume(state, 0, undefined);
	const own = runtime.calleeOf(state).prototype;
	const generator = runtime.newObject(
		runtime.isObject(own) ? own : generatorPrototype,
		CLASS_GENERATOR
	);
	runtime.setData(generator, state);
	runtime.setExtra(generator, 0);
	return generator;
});

runtime.DELEGATE((iterator, next, mode, value) => {
	if (mode === 0) return runtime.call(next, iterator, value);
	const name = mode === 1 ? "throw" : "return";
	const method = iterator[name];
	if (method === undefined || method === null) {
		if (mode === 2) return undefined;
		const close = iterator.return;
		if (close !== undefined && close !== null) runtime.call(close, iterator);
		throw new TypeError("The iterator does not provide a 'throw' method");
	}
	return runtime.call(method, iterator, value);
});

const arrayIteratorPrototype = runtime.newObject(iteratorPrototype, 0);
defineMethods(arrayIteratorPrototype, {
	next() {
		const record = runtime.dataOf(this);
		const { target } = record;
		if (target === undefined) return { value: undefined, done: true };
		const index = record.index++;
		if (index >= target.length) {
			record.target = undefined;
			return { value: undefined, done: true };
		}
		return { value: target[index], done: false };
	}
});
runtime.ARRAY_ITERATOR_PROTOTYPE(arrayIteratorPrototype);
runtime.ARRAY_ITERATOR_NEXT(arrayIteratorPrototype.next);

/**
 * @param {object} target an array or another object with a length
 * @returns {object} an iterator of its values
 */
const newArrayIterator = (target) => {
	const iterator = runtime.newObject(
		arrayIteratorPrototype,
		CLASS_ARRAY_ITERATOR
	);
	runtime.setData(iterator, { target, index: 0 });
	return iterator;
};

module.exports = { iteratorPrototype, newArrayIterator };
