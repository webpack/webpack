/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `Iterator` with its helpers, generators and the iterators of the built-ins.
 */

const {
	CONFIGURABLE,
	defineConstructor,
	defineMethods,
	defineValue
} = require("./define");
const { RangeError, TypeError, show, showPlain } = require("./errors");

const CLASS_GENERATOR = 30;
const CLASS_ARRAY_ITERATOR = 31;
const CLASS_ITERATOR_HELPER = 50;
const CLASS_WRAPPED_ITERATOR = 51;
const ITERATOR_PROTOTYPE = 173;
const ENUMERABLE = 2;
const PLAIN = 7;
const MAXIMUM_LENGTH = 4294967295;
const MAXIMUM_INTEGER = 9007199254740991;
const INFINITE = 1 / 0;

const iteratorPrototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
runtime.ITERATOR_PROTOTYPE(iteratorPrototype);

/**
 * @param {object} prototype a prototype
 * @param {string} name what `Object.prototype.toString` calls its objects
 * @returns {void}
 */
const defineTag = (prototype, name) => {
	defineValue(prototype, runtime.SYMBOL_TO_STRING_TAG(), name, CONFIGURABLE);
};

/**
 * Closes an iterator because of an error, which hides one that closing throws.
 * @param {object} iterator an iterator's record
 * @returns {void}
 */
const closeQuietly = (iterator) => {
	try {
		runtime.closeIterator(iterator, 0);
	} catch (_error) {
		// The first error is the one the program sees.
	}
};

/**
 * Closes an iterator whose `next` was not read yet, for an argument it refuses.
 * @param {object} iterator the iterator
 * @param {unknown} error what is thrown
 * @returns {never} it throws
 */
const refuse = (iterator, error) => {
	try {
		const close = iterator.return;
		if (close !== undefined && close !== null) runtime.call(close, iterator);
	} catch (_error) {
		// As above.
	}
	throw error;
};

/**
 * @param {unknown} value what a method is given to call
 * @returns {string} it as the error that it is no function names it
 */
const showNotCallable = (value) => {
	const type = typeof value;
	if (type === "string") return `string "${value}"`;
	return value === null || type === "number" || type === "boolean"
		? `${type} ${value}`
		: type;
};

/**
 * @param {unknown} callback what a method is given to call
 * @returns {void}
 */
const checkCallable = (callback) => {
	if (!runtime.isCallable(callback)) {
		throw new TypeError(`${showNotCallable(callback)} is not a function`);
	}
};

/**
 * @param {unknown} value `this` of a method of `Iterator.prototype`
 * @param {string} name the method's name
 * @returns {object} it, an object
 */
const checkIterator = (value, name) => {
	if (!runtime.isObject(value)) {
		throw new TypeError(`Iterator.prototype.${name} called on non-object`);
	}
	return value;
};

/**
 * @param {unknown} value `this` of a method of `Iterator.prototype`
 * @param {string} name the method's name
 * @param {unknown} callback what it is given to call
 * @returns {object} the iterator's record
 */
const iterateWith = (value, name, callback) => {
	const iterator = checkIterator(value, name);
	if (!runtime.isCallable(callback)) {
		refuse(
			iterator,
			new TypeError(`${showNotCallable(callback)} is not a function`)
		);
	}
	return runtime.iteratorOf(iterator);
};

// Generators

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
		throw new TypeError(
			`Method [Generator].prototype.${["next", "throw", "return"][mode]} called on incompatible receiver ${showPlain(generator)}`
		);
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
defineTag(generatorPrototype, "Generator");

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

// Iterators of arrays

const arrayIteratorPrototype = runtime.newObject(iteratorPrototype, 0);
defineMethods(arrayIteratorPrototype, {
	next() {
		if (runtime.classOf(this) !== CLASS_ARRAY_ITERATOR) {
			throw new TypeError(
				`next method called on incompatible receiver ${showPlain(this)}`
			);
		}
		const record = runtime.dataOf(this);
		const { kind, target } = record;
		if (target === undefined) return { value: undefined, done: true };
		const { index } = record;
		const length = runtime.isView(target)
			? runtime.viewLength(target)
			: runtime.lengthOfObject(target);
		if (length === -1) {
			throw new TypeError(
				"Cannot perform %ArrayIteratorPrototype%.next on a detached ArrayBuffer"
			);
		}
		if (index >= length) {
			record.target = undefined;
			return { value: undefined, done: true };
		}
		record.index = index + 1;
		return {
			value:
				kind === 0
					? index
					: kind === 1
						? target[index]
						: [index, target[index]],
			done: false
		};
	}
});
defineTag(arrayIteratorPrototype, "Array Iterator");
runtime.ARRAY_ITERATOR_PROTOTYPE(arrayIteratorPrototype);
runtime.ARRAY_ITERATOR_NEXT(arrayIteratorPrototype.next);

/**
 * @param {object} target an array or another object with a length
 * @param {number} kind `0` for its indexes, `1` for its values, `2` for pairs of both
 * @returns {object} an iterator of them
 */
const newArrayIterator = (target, kind) => {
	const iterator = runtime.newObject(
		arrayIteratorPrototype,
		CLASS_ARRAY_ITERATOR
	);
	runtime.setData(iterator, { target, index: 0, kind });
	return iterator;
};

// Iterator helpers: each holds what gives its next value and what closes it.

const STARTED = 0;
const STOPPED = 1;
const RUNNING = 2;
const DONE = 3;
const END = runtime.newObject(null, 0);

const helperPrototype = runtime.newObject(iteratorPrototype, 0);

/**
 * @param {() => unknown} step gives the next value, `END` for none
 * @param {() => void} close closes the iterators it reads
 * @returns {object} an iterator helper
 */
const newHelper = (step, close) => {
	const helper = runtime.newObject(helperPrototype, CLASS_ITERATOR_HELPER);
	runtime.setData(helper, { step, close, status: STARTED });
	return helper;
};

/**
 * @param {unknown} value `this` of a helper's method
 * @returns {object} what the helper holds, unless it is running
 */
const helperOf = (value) => {
	if (runtime.classOf(value) !== CLASS_ITERATOR_HELPER) {
		throw new TypeError(
			`Iterator Helper method called on incompatible receiver ${showPlain(value)}`
		);
	}
	const state = runtime.dataOf(value);
	if (state.status === RUNNING) {
		throw new TypeError("Generator is already running");
	}
	return state;
};

defineMethods(helperPrototype, {
	next() {
		const state = helperOf(this);
		if (state.status === DONE) return { value: undefined, done: true };
		state.status = RUNNING;
		let value;
		try {
			value = state.step();
		} catch (error) {
			state.status = DONE;
			throw error;
		}
		if (value === END) {
			state.status = DONE;
			return { value: undefined, done: true };
		}
		state.status = STOPPED;
		return { value, done: false };
	},
	return() {
		const state = helperOf(this);
		if (state.status !== DONE) {
			const isStarted = state.status === STOPPED;
			state.status = isStarted ? RUNNING : DONE;
			try {
				state.close();
			} finally {
				state.status = DONE;
			}
		}
		return { value: undefined, done: true };
	}
});
defineTag(helperPrototype, "Iterator Helper");

/**
 * @param {object} source the record of the only iterator a helper reads
 * @param {() => unknown} step gives the next value, `END` for none
 * @returns {object} the helper
 */
const newHelperOf = (source, step) =>
	newHelper(step, () => runtime.closeIterator(source, 1));

/**
 * Calls a callback, and closes the iterator when it throws.
 * @param {object} source the iterator's record
 * @param {Function} callback what to call
 * @param {unknown} item its first argument
 * @param {number} index its second
 * @returns {unknown} what it returned
 */
const callOver = (source, callback, item, index) => {
	try {
		return runtime.call(callback, undefined, item, index);
	} catch (error) {
		closeQuietly(source);
		throw error;
	}
};

/**
 * `GetIteratorFlattenable`.
 * @param {unknown} value an iterable or an iterator
 * @param {boolean} takesStrings whether a string is one
 * @returns {object} the iterator's record
 */
const flattenable = (value, takesStrings) => {
	if (
		!runtime.isObject(value) &&
		!(takesStrings && typeof value === "string")
	) {
		throw new TypeError(`${show(value)} is not an object`);
	}
	const method = value[runtime.SYMBOL_ITERATOR()];
	return runtime.iteratorOf(
		method === undefined || method === null
			? value
			: runtime.call(method, value)
	);
};

/**
 * `IteratorCloseAll`, from the last to the first.
 * @param {object[]} iterators the records, those that ended among them
 * @returns {void}
 */
const closeAll = (iterators) => {
	let hasFailed = false;
	let failure;
	for (let i = iterators.length - 1; i >= 0; i--) {
		try {
			runtime.closeIterator(iterators[i], 1);
		} catch (error) {
			if (!hasFailed) failure = error;
			hasFailed = true;
		}
	}
	if (hasFailed) throw failure;
};

/**
 * @param {object[]} iterators the records, those that ended among them
 * @param {unknown} error why they are closed
 * @returns {never} it throws
 */
const failAll = (iterators, error) => {
	for (let i = iterators.length - 1; i >= 0; i--) closeQuietly(iterators[i]);
	throw error;
};

/**
 * The number a method of `Iterator.prototype` is given to count by.
 * @param {object} iterator the iterator, closed when the number is refused
 * @param {unknown} value what is given
 * @returns {number} it as an integer or `Infinity`
 */
const toLimit = (iterator, value) => {
	let limit = 0;
	try {
		limit = runtime.toNumber(value);
	} catch (error) {
		refuse(iterator, error);
	}
	if (
		limit !== limit ||
		runtime.toInteger(limit) < 0 ||
		(limit > MAXIMUM_INTEGER && limit !== INFINITE)
	) {
		refuse(iterator, new RangeError(`${show(value)} must be positive`));
	}
	return runtime.toInteger(limit);
};

/**
 * @param {object} iterator the iterator, closed when the size is refused
 * @param {unknown} size how many items a chunk or a window holds
 * @returns {void}
 */
const checkSize = (iterator, size) => {
	if (typeof size !== "number" || size % 1 !== 0) {
		refuse(iterator, new TypeError(`${show(size)} is not an integer`));
	}
	if (size < 1 || size > MAXIMUM_LENGTH) {
		refuse(iterator, new RangeError(`${size} is out of range`));
	}
};

/**
 * @param {object} source an iterator's record
 * @param {Function} callback what is asked of each item
 * @param {boolean} wanted the answer that ends the search
 * @returns {unknown} the item it was given for, `END` for none
 */
const search = (source, callback, wanted) => {
	for (let index = 0; ; index++) {
		const item = runtime.stepIterator(source);
		if (runtime.isHole(item)) return END;
		if (runtime.toBoolean(callOver(source, callback, item, index)) === wanted) {
			runtime.closeIterator(source, 1);
			return item;
		}
	}
};

defineMethods(iteratorPrototype, {
	[runtime.SYMBOL_ITERATOR()]() {
		return this;
	},
	[runtime.SYMBOL_DISPOSE()]() {
		const close = this.return;
		if (close !== undefined && close !== null) runtime.call(close, this);
	},
	chunks(size) {
		const iterator = checkIterator(this, "chunks");
		checkSize(iterator, size);
		const source = runtime.iteratorOf(iterator);
		return newHelperOf(source, () => {
			const chunk = [];
			while (chunk.length < size) {
				const item = runtime.stepIterator(source);
				if (runtime.isHole(item)) return chunk.length === 0 ? END : chunk;
				runtime.push(chunk, item);
			}
			return chunk;
		});
	},
	drop(limit) {
		const iterator = checkIterator(this, "drop");
		let left = toLimit(iterator, limit);
		const source = runtime.iteratorOf(iterator);
		return newHelperOf(source, () => {
			for (; left > 0; left--) if (!runtime.skipItem(source)) return END;
			const item = runtime.stepIterator(source);
			return runtime.isHole(item) ? END : item;
		});
	},
	every(callback) {
		const source = iterateWith(this, "every", callback);
		return search(source, callback, false) === END;
	},
	filter(callback) {
		const source = iterateWith(this, "filter", callback);
		let index = 0;
		return newHelperOf(source, () => {
			for (;;) {
				const item = runtime.stepIterator(source);
				if (runtime.isHole(item)) return END;
				if (callOver(source, callback, item, index++)) return item;
			}
		});
	},
	find(callback) {
		const source = iterateWith(this, "find", callback);
		const item = search(source, callback, true);
		return item === END ? undefined : item;
	},
	flatMap(callback) {
		const source = iterateWith(this, "flatMap", callback);
		let index = 0;
		let inner;
		return newHelper(
			() => {
				for (;;) {
					if (inner === undefined) {
						const item = runtime.stepIterator(source);
						if (runtime.isHole(item)) return END;
						const mapped = callOver(source, callback, item, index++);
						try {
							inner = flattenable(mapped, false);
						} catch (error) {
							failAll([source], error);
						}
					}
					try {
						const item = runtime.stepIterator(inner);
						if (!runtime.isHole(item)) return item;
					} catch (error) {
						failAll([source], error);
					}
					inner = undefined;
				}
			},
			() => closeAll(inner === undefined ? [source] : [source, inner])
		);
	},
	forEach(callback) {
		const source = iterateWith(this, "forEach", callback);
		for (let index = 0; ; index++) {
			const item = runtime.stepIterator(source);
			if (runtime.isHole(item)) return;
			callOver(source, callback, item, index);
		}
	},
	includes(target, skipped = undefined) {
		const iterator = checkIterator(this, "includes");
		let left = 0;
		if (skipped !== undefined) {
			if (
				typeof skipped !== "number" ||
				skipped !== skipped ||
				runtime.toInteger(skipped) !== skipped
			) {
				refuse(iterator, new TypeError(`${show(skipped)} is not an integer`));
			}
			if (skipped < 0 || (skipped > MAXIMUM_INTEGER && skipped !== INFINITE)) {
				refuse(iterator, new RangeError(`${skipped} is out of range`));
			}
			left = skipped;
		}
		const source = runtime.iteratorOf(iterator);
		for (;;) {
			const item = runtime.stepIterator(source);
			if (runtime.isHole(item)) return false;
			if (left > 0) {
				left--;
			} else if (runtime.sameValueZero(item, target)) {
				runtime.closeIterator(source, 1);
				return true;
			}
		}
	},
	join(separator) {
		const iterator = checkIterator(this, "join");
		let between = ",";
		if (separator !== undefined) {
			try {
				between = `${separator}`;
			} catch (error) {
				refuse(iterator, error);
			}
		}
		const source = runtime.iteratorOf(iterator);
		let text = "";
		for (let isFirst = true; ; isFirst = false) {
			const item = runtime.stepIterator(source);
			if (runtime.isHole(item)) return text;
			if (!isFirst) text += between;
			if (item === undefined || item === null) continue;
			try {
				text += `${item}`;
			} catch (error) {
				failAll([source], error);
			}
		}
	},
	map(callback) {
		const source = iterateWith(this, "map", callback);
		let index = 0;
		return newHelperOf(source, () => {
			const item = runtime.stepIterator(source);
			return runtime.isHole(item)
				? END
				: callOver(source, callback, item, index++);
		});
	},
	reduce(callback, initial = undefined) {
		const count = runtime.argumentCount();
		const source = iterateWith(this, "reduce", callback);
		let result = initial;
		let index = 0;
		if (count < 2) {
			result = runtime.stepIterator(source);
			if (runtime.isHole(result)) {
				throw new TypeError("Reduce of a done iterator with no initial value");
			}
			index = 1;
		}
		for (; ; index++) {
			const item = runtime.stepIterator(source);
			if (runtime.isHole(item)) return result;
			try {
				result = runtime.call(callback, undefined, result, item, index);
			} catch (error) {
				failAll([source], error);
			}
		}
	},
	some(callback) {
		const source = iterateWith(this, "some", callback);
		return search(source, callback, true) !== END;
	},
	take(limit) {
		const iterator = checkIterator(this, "take");
		let left = toLimit(iterator, limit);
		const source = runtime.iteratorOf(iterator);
		return newHelperOf(source, () => {
			if (left === 0) {
				runtime.closeIterator(source, 1);
				return END;
			}
			left--;
			const item = runtime.stepIterator(source);
			return runtime.isHole(item) ? END : item;
		});
	},
	toArray() {
		return runtime.restOf(runtime.iteratorOf(checkIterator(this, "toArray")));
	},
	windows(size, undersized = undefined) {
		const iterator = checkIterator(this, "windows");
		checkSize(iterator, size);
		if (
			undersized !== undefined &&
			undersized !== "only-full" &&
			undersized !== "allow-partial"
		) {
			refuse(
				iterator,
				new TypeError(
					`${show(undersized)} is not "only-full" or "allow-partial"`
				)
			);
		}
		const source = runtime.iteratorOf(iterator);
		let last = [];
		return newHelperOf(source, () => {
			const window = [];
			for (let i = last.length === size ? 1 : 0; i < last.length; i++) {
				runtime.push(window, last[i]);
			}
			while (window.length < size) {
				const item = runtime.stepIterator(source);
				if (runtime.isHole(item)) {
					return undersized === "allow-partial" &&
						last.length === 0 &&
						window.length > 0
						? window
						: END;
				}
				runtime.push(window, item);
			}
			last = window;
			const copy = [];
			for (let i = 0; i < size; i++) runtime.push(copy, window[i]);
			return copy;
		});
	}
});

const IteratorClass = defineConstructor(
	"Iterator",
	0,
	function () {
		if (new.target === undefined) {
			throw new TypeError("Constructor Iterator requires 'new'");
		}
		if (new.target === IteratorClass) {
			throw new TypeError("Abstract class Iterator not directly constructable");
		}
		return runtime.createFrom(new.target, ITERATOR_PROTOTYPE, 0);
	},
	iteratorPrototype
);

/**
 * `SetterThatIgnoresPrototypeProperties`.
 * @param {unknown} object what a property of `Iterator.prototype` is set on
 * @param {string | symbol} name its name
 * @param {unknown} value its value
 * @returns {void}
 */
const setOwn = (object, name, value) => {
	if (!runtime.isObject(object)) {
		throw new TypeError("Iterator.prototype setter called on non-object");
	}
	if (object === iteratorPrototype) {
		throw new TypeError("Cannot assign to this property of Iterator.prototype");
	}
	const key = runtime.toPropertyKey(name);
	if (runtime.getOwn(object, key)) object[name] = value;
	else runtime.defineField(object, key, value);
};

runtime.removeOwn(iteratorPrototype, runtime.toKey("constructor"));
defineMethods(iteratorPrototype, {
	get [runtime.SYMBOL_TO_STRING_TAG()]() {
		return "Iterator";
	},
	set [runtime.SYMBOL_TO_STRING_TAG()](value) {
		setOwn(this, runtime.SYMBOL_TO_STRING_TAG(), value);
	},
	get constructor() {
		return IteratorClass;
	},
	set constructor(value) {
		setOwn(this, "constructor", value);
	}
});

const wrappedPrototype = runtime.newObject(iteratorPrototype, 0);

/**
 * @param {unknown} value `this` of a method of what `Iterator.from` returned
 * @returns {object} the record of the iterator it wraps
 */
const wrappedOf = (value) => {
	if (runtime.classOf(value) !== CLASS_WRAPPED_ITERATOR) {
		throw new TypeError(
			`Wrap for valid iterator method called on incompatible receiver ${showPlain(value)}`
		);
	}
	return runtime.dataOf(value);
};

defineMethods(wrappedPrototype, {
	next() {
		const source = wrappedOf(this);
		return runtime.call(
			runtime.iteratorMethod(source),
			runtime.iteratorTarget(source)
		);
	},
	return() {
		const iterator = runtime.iteratorTarget(wrappedOf(this));
		const close = iterator.return;
		return close === undefined || close === null
			? { value: undefined, done: true }
			: runtime.call(close, iterator);
	}
});

/**
 * @param {unknown} options what `zip` is given beside the iterables
 * @returns {{ mode: string, padding: unknown }} what it says
 */
const zipOptions = (options) => {
	if (options === undefined) return { mode: "shortest", padding: undefined };
	if (!runtime.isObject(options)) {
		throw new TypeError(`${show(options)} is not an object`);
	}
	let { mode } = options;
	if (mode === undefined) mode = "shortest";
	if (mode !== "shortest" && mode !== "longest" && mode !== "strict") {
		throw new TypeError(
			`${show(mode)} is not "shortest", "longest" or "strict"`
		);
	}
	let padding;
	if (mode === "longest") {
		({ padding } = options);
		if (padding !== undefined && !runtime.isObject(padding)) {
			throw new TypeError(`${show(padding)} is not an object`);
		}
	}
	return { mode, padding };
};

/**
 * Checks that every other iterator ends where the first one did.
 * @param {object[]} sources the iterators' records, in strict mode
 * @returns {object} `END`
 */
const checkEnds = (sources) => {
	for (let i = 1; i < sources.length; i++) {
		let isMore = false;
		try {
			isMore = runtime.skipItem(sources[i]);
		} catch (error) {
			failAll(sources, error);
		}
		if (isMore) {
			failAll(sources, new TypeError("Iterators have different lengths"));
		}
	}
	return END;
};

/**
 * `IteratorZip`.
 * @param {object[]} sources the iterators' records
 * @param {string} mode what happens once one ends
 * @param {unknown[]} padding what an iterator that ended gives, in longest mode
 * @param {(results: unknown[]) => object} finish makes what is given of the results
 * @returns {object} the helper
 */
const zip = (sources, mode, padding, finish) => {
	const count = sources.length;
	let open = count;
	const hasEnded = [];
	for (let i = 0; i < count; i++) runtime.push(hasEnded, false);
	return newHelper(
		() => {
			if (count === 0) return END;
			const results = [];
			for (let i = 0; i < count; i++) {
				if (hasEnded[i]) {
					runtime.push(results, padding[i]);
					continue;
				}
				let item;
				try {
					item = runtime.stepIterator(sources[i]);
				} catch (error) {
					failAll(sources, error);
				}
				if (!runtime.isHole(item)) {
					runtime.push(results, item);
					continue;
				}
				if (mode === "shortest") {
					closeAll(sources);
					return END;
				}
				if (mode === "strict") {
					if (i === 0) return checkEnds(sources);
					failAll(sources, new TypeError("Iterators have different lengths"));
				}
				open--;
				if (open === 0) return END;
				hasEnded[i] = true;
				runtime.push(results, padding[i]);
			}
			return finish(results);
		},
		() => closeAll(sources)
	);
};

/**
 * @param {object} padding what the program gave
 * @param {object[]} sources the iterators' records, closed when it throws
 * @returns {unknown[]} as many values, `undefined` past its end
 */
const readPadding = (padding, sources) => {
	const values = [];
	try {
		const iterator = runtime.startSlowIterator(padding);
		for (let i = 0; i < sources.length; i++) {
			const item = runtime.stepIterator(iterator);
			runtime.push(values, runtime.isHole(item) ? undefined : item);
		}
		runtime.closeIterator(iterator, 1);
	} catch (error) {
		failAll(sources, error);
	}
	return values;
};

defineMethods(IteratorClass, {
	concat(...items) {
		const methods = [];
		for (let i = 0; i < items.length; i++) {
			if (!runtime.isObject(items[i])) {
				throw new TypeError(`${show(items[i])} is not an object`);
			}
			const method = items[i][runtime.SYMBOL_ITERATOR()];
			if (!runtime.isCallable(method)) {
				throw new TypeError(`${show(items[i])} is not iterable`);
			}
			runtime.push(methods, method);
		}
		let at = 0;
		let inner;
		return newHelper(
			() => {
				for (;;) {
					if (inner === undefined) {
						if (at === items.length) return END;
						const index = at++;
						inner = runtime.iteratorOf(
							runtime.call(methods[index], items[index])
						);
					}
					const item = runtime.stepIterator(inner);
					if (!runtime.isHole(item)) return item;
					inner = undefined;
				}
			},
			() => {
				if (inner !== undefined) runtime.closeIterator(inner, 1);
			}
		);
	},
	from(value) {
		if (!runtime.isObject(value) && typeof value !== "string") {
			throw new TypeError("Iterator.from called on non-object");
		}
		const source = flattenable(value, true);
		const iterator = runtime.iteratorTarget(source);
		if (runtime.ordinaryHasInstance(IteratorClass, iterator)) return iterator;
		const wrapped = runtime.newObject(wrappedPrototype, CLASS_WRAPPED_ITERATOR);
		runtime.setData(wrapped, source);
		return wrapped;
	},
	zip(iterables, options = undefined) {
		if (!runtime.isObject(iterables)) {
			throw new TypeError(`${show(iterables)} is not an object`);
		}
		const { mode, padding } = zipOptions(options);
		const sources = [];
		const input = runtime.startSlowIterator(iterables);
		for (;;) {
			let item;
			try {
				item = runtime.stepIterator(input);
			} catch (error) {
				failAll(sources, error);
			}
			if (runtime.isHole(item)) break;
			try {
				runtime.push(sources, flattenable(item, false));
			} catch (error) {
				for (let i = sources.length - 1; i >= 0; i--) closeQuietly(sources[i]);
				failAll([input], error);
			}
		}
		return zip(
			sources,
			mode,
			padding === undefined ? [] : readPadding(padding, sources),
			(results) => results
		);
	},
	zipKeyed(iterables, options = undefined) {
		if (!runtime.isObject(iterables)) {
			throw new TypeError(`${show(iterables)} is not an object`);
		}
		const { mode, padding } = zipOptions(options);
		const sources = [];
		const names = [];
		const values = [];
		const all = runtime.ownKeys(iterables);
		try {
			for (let i = 0; i < all.length; i++) {
				const key = runtime.toKey(all[i]);
				if (
					!runtime.getOwn(iterables, key) ||
					(runtime.foundFlags() & ENUMERABLE) === 0
				) {
					continue;
				}
				const value = iterables[all[i]];
				if (value === undefined) continue;
				runtime.push(names, all[i]);
				runtime.push(sources, flattenable(value, false));
			}
			if (padding !== undefined) {
				for (let i = 0; i < names.length; i++) {
					runtime.push(values, padding[names[i]]);
				}
			}
		} catch (error) {
			failAll(sources, error);
		}
		return zip(sources, mode, values, (results) => {
			const object = runtime.newObject(null, 0);
			for (let i = 0; i < names.length; i++) {
				runtime.defineData(object, runtime.toKey(names[i]), results[i], PLAIN);
			}
			return object;
		});
	}
});

module.exports = {
	IteratorClass,
	checkCallable,
	closeQuietly,
	defineTag,
	generatorPrototype,
	iteratorPrototype,
	newArrayIterator
};
