/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * What `using` and `await using` call, `DisposableStack`,
 * `AsyncDisposableStack` and `SuppressedError`.
 */

const {
	CONFIGURABLE,
	HIDDEN,
	defineConstructor,
	defineMethods,
	defineValue
} = require("./define");
const {
	Error,
	ReferenceError,
	TypeError,
	makeErrorClass,
	showPlain
} = require("./errors");
const { newPromise, rejectPromise, resolvePromise } = require("./promises");

const CLASS_STACK = 74;
const CLASS_ASYNC_STACK = 75;
// The places of the prototypes among the intrinsics.
const STACK_PLACE = 221;
const ASYNC_STACK_PLACE = 222;

const SuppressedError = makeErrorClass(
	"SuppressedError",
	Error,
	2,
	(error, args) => {
		defineValue(error, "error", args.length > 0 ? args[0] : undefined, HIDDEN);
		defineValue(
			error,
			"suppressed",
			args.length > 1 ? args[1] : undefined,
			HIDDEN
		);
	}
);

/**
 * What a scope or a stack must dispose of.
 * @typedef {object} Resources
 * @property {{ value: unknown, method: Function | undefined, isAsync: boolean }[]} list each value and what disposes of it, `undefined` for one that only waits
 * @property {boolean} isThrown whether an error is on its way
 * @property {unknown} error that error
 * @property {boolean} isNew whether disposing threw it
 * @property {boolean} needsAwait whether to wait once, as `await using` was given nothing
 * @property {boolean} hasAwaited whether it waited already
 */

/**
 * @returns {Resources} an empty list of them
 */
const newResources = () => ({
	list: [],
	isThrown: false,
	error: undefined,
	isNew: false,
	needsAwait: false,
	hasAwaited: false
});

/**
 * @param {object} object any value
 * @param {symbol} symbol a method's name
 * @returns {Function | undefined} the method, `undefined` for none
 */
const methodOf = (object, symbol) => {
	const method = object[symbol];
	if (method === undefined || method === null) return undefined;
	if (typeof method !== "function") {
		throw new TypeError(`${showPlain(method)} is not a function`);
	}
	return method;
};

/**
 * `GetDisposeMethod`.
 * @param {object} value an object
 * @param {boolean} isAsync whether disposing of it may wait
 * @returns {Function | undefined} what disposes of it
 */
const disposeMethodOf = (value, isAsync) => {
	if (isAsync) {
		const method = methodOf(value, runtime.SYMBOL_ASYNC_DISPOSE());
		if (method !== undefined) return method;
	}
	const method = methodOf(value, runtime.SYMBOL_DISPOSE());
	if (method === undefined || !isAsync) return method;
	return function () {
		const promise = newPromise();
		try {
			runtime.call(method, this);
			resolvePromise(promise, undefined);
		} catch (error) {
			rejectPromise(promise, error);
		}
		return promise;
	};
};

/**
 * `AddDisposableResource`.
 * @param {Resources} resources where it goes
 * @param {unknown} value what a declaration or a stack is given
 * @param {boolean} isAsync whether disposing of it may wait
 * @returns {void}
 */
const addResource = (resources, value, isAsync) => {
	if (value === undefined || value === null) {
		if (isAsync) {
			runtime.push(resources.list, { value, method: undefined, isAsync });
		}
		return;
	}
	if (!runtime.isObject(value)) {
		throw new TypeError(`${showPlain(value)} is not an object`);
	}
	const method = disposeMethodOf(value, isAsync);
	if (method === undefined) {
		throw new TypeError(
			isAsync
				? "Symbol(Symbol.asyncDispose) is not a function"
				: "Symbol(Symbol.dispose) is not a function"
		);
	}
	runtime.push(resources.list, { value, method, isAsync });
};

/**
 * @param {Resources} resources what is disposed of
 * @param {unknown} error what disposing of one threw
 * @returns {void}
 */
const addError = (resources, error) => {
	resources.error = resources.isThrown
		? new SuppressedError(
				error,
				resources.error,
				"An error was suppressed during disposal"
			)
		: error;
	resources.isThrown = true;
	resources.isNew = true;
};

/**
 * `DisposeResources`, up to where it waits.
 * @param {Resources} resources what is disposed of
 * @returns {unknown} what to wait for, the hole when all is done; what disposing threw is thrown then
 */
const step = (resources) => {
	const { list } = resources;
	while (list.length > 0) {
		const { value, method, isAsync } = list[list.length - 1];
		if (!isAsync && resources.needsAwait && !resources.hasAwaited) {
			resources.needsAwait = false;
			return undefined;
		}
		list.length--;
		if (method === undefined) {
			resources.needsAwait = true;
			continue;
		}
		try {
			const result = runtime.call(method, value);
			if (isAsync) {
				resources.hasAwaited = true;
				return result;
			}
		} catch (error) {
			addError(resources, error);
		}
	}
	if (resources.needsAwait && !resources.hasAwaited) {
		resources.needsAwait = false;
		return undefined;
	}
	if (resources.isNew) throw resources.error;
	return runtime.hole();
};

runtime.ADD_RESOURCE((known, value, isAsync) => {
	const resources = known === undefined ? newResources() : known;
	addResource(resources, value, isAsync);
	return resources;
});

runtime.DISPOSE_RESOURCES((resources, isThrown, error, isNext) => {
	if (isThrown) {
		if (isNext) {
			addError(resources, error);
		} else {
			resources.isThrown = true;
			resources.error = error;
		}
	}
	return step(resources);
});

// The stacks: their data is what they dispose of, `undefined` once they have.

/**
 * @param {string} name a class's name
 * @param {number} kind the class of its instances
 * @param {number} place where its prototype is among the intrinsics
 * @param {boolean} isAsync whether disposing waits
 * @returns {object} its prototype
 */
const defineStack = (name, kind, place, isAsync) => {
	const prototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
	/**
	 * @returns {object} a new stack
	 */
	const constructor = function () {
		if (new.target === undefined) {
			throw new TypeError(`Constructor ${name} requires 'new'`);
		}
		const stack = runtime.createFrom(new.target, place, kind);
		runtime.setData(stack, newResources());
		return stack;
	};
	defineConstructor(name, 0, constructor, prototype);

	/**
	 * @param {unknown} stack what a method was called on
	 * @param {string} method the method's name
	 * @returns {Resources | undefined} what the stack disposes of
	 */
	const resourcesOf = (stack, method) => {
		if (!runtime.isObject(stack) || runtime.classOf(stack) !== kind) {
			throw new TypeError(
				`Method ${name}.prototype.${method} called on incompatible receiver ${showPlain(stack)}`
			);
		}
		return runtime.dataOf(stack);
	};

	/**
	 * @param {unknown} stack what a method was called on
	 * @param {string} method the method's name
	 * @returns {Resources} what the stack disposes of, which it has not yet
	 */
	const openResourcesOf = (stack, method) => {
		const resources = resourcesOf(stack, method);
		if (resources === undefined) {
			throw new ReferenceError(
				`Cannot call ${name}.prototype.${method} on an already-disposed ${name}`
			);
		}
		return resources;
	};

	/**
	 * @param {unknown} callback what a method was given to call
	 * @returns {void}
	 */
	const checkCallback = (callback) => {
		if (typeof callback !== "function") {
			throw new TypeError(`${showPlain(callback)} is not a function`);
		}
	};

	defineMethods(prototype, {
		adopt(value, onDispose) {
			const { list } = openResourcesOf(this, "adopt");
			checkCallback(onDispose);
			runtime.push(list, {
				value: undefined,
				method: () => runtime.call(onDispose, undefined, value),
				isAsync
			});
			return value;
		},
		defer(onDispose) {
			const { list } = openResourcesOf(this, "defer");
			checkCallback(onDispose);
			runtime.push(list, { value: undefined, method: onDispose, isAsync });
		},
		get disposed() {
			return resourcesOf(this, "disposed") === undefined;
		},
		move() {
			const resources = openResourcesOf(this, "move");
			const stack = runtime.newObject(prototype, kind);
			runtime.setData(stack, resources);
			runtime.setData(this, undefined);
			return stack;
		},
		use(value) {
			addResource(openResourcesOf(this, "use"), value, isAsync);
			return value;
		}
	});
	if (isAsync) {
		defineMethods(prototype, {
			disposeAsync() {
				try {
					const resources = resourcesOf(this, "disposeAsync");
					runtime.setData(this, undefined);
					return disposeAll(resources);
				} catch (error) {
					const promise = newPromise();
					rejectPromise(promise, error);
					return promise;
				}
			}
		});
	} else {
		defineMethods(prototype, {
			dispose() {
				const resources = resourcesOf(this, "dispose");
				if (resources === undefined) return;
				runtime.setData(this, undefined);
				step(resources);
			}
		});
	}
	defineValue(
		prototype,
		isAsync ? runtime.SYMBOL_ASYNC_DISPOSE() : runtime.SYMBOL_DISPOSE(),
		isAsync ? prototype.disposeAsync : prototype.dispose,
		HIDDEN
	);
	defineValue(prototype, runtime.SYMBOL_TO_STRING_TAG(), name, CONFIGURABLE);
	return prototype;
};

/**
 * @param {Resources | undefined} resources what a stack disposes of, `undefined` once it has
 * @returns {Promise<void>} settled once it has
 */
const disposeAll = async (resources) => {
	if (resources === undefined) return;
	let value = step(resources);
	while (!runtime.isHole(value)) {
		try {
			await value;
		} catch (error) {
			addError(resources, error);
		}
		value = step(resources);
	}
};

runtime.DISPOSABLE_STACK_PROTOTYPE(
	defineStack("DisposableStack", CLASS_STACK, STACK_PLACE, false)
);
runtime.ASYNC_DISPOSABLE_STACK_PROTOTYPE(
	defineStack(
		"AsyncDisposableStack",
		CLASS_ASYNC_STACK,
		ASYNC_STACK_PLACE,
		true
	)
);

module.exports = { SuppressedError };
