/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The modules of a program as it runs: their evaluation, one at a time or
 * waiting for each other, their namespace objects, and `import()`.
 */

const { advanceFunction } = require("./async");
const { Error: ErrorClass, SyntaxError, TypeError, show } = require("./errors");
const { defineTag } = require("./iterators");
const {
	enqueue,
	newPromise,
	performThen,
	rejectPromise,
	resolvePromise
} = require("./promises");
const { defineExotic } = require("./proxies");

const CLASS_NAMESPACE = 71;
const HAS_HOOKS = 16;
// What the runtime reads for a private name, which asks no hook.
const NOT_EXTENSIBLE = 1;

// What a module is doing.
const UNLINKED = 0;
const LINKED = 1;
const EVALUATING = 2;
const EVALUATING_ASYNC = 3;
const EVALUATED = 4;

// Whether a module waits: never yet, or not any more; else a place in the order.
const NOT_ORDERED = 0;
const DONE = -1;

const PHASE_DEFER = 1;
const PHASE_SOURCE = 2;

/**
 * A module of the program.
 * @typedef {object} ModuleRecord
 * @property {unknown} state its coroutine
 * @property {number[]} requests the places of the modules it is evaluated after, `-1 - place` for a deferred one
 * @property {string[]} names what it exports, in order
 * @property {number[]} slots where each of those is, below `0` a namespace
 * @property {object} places the place of each name among the names
 * @property {boolean} hasAwait whether its own statements await
 * @property {string | undefined} failure why it cannot run
 * @property {string | undefined} failureName the name of that error's class
 * @property {number} status what it is doing
 * @property {boolean} isFailed whether evaluating it threw
 * @property {unknown} error what it threw
 * @property {number} depth its place in the walk that found it
 * @property {number} ancestor the least such place it leads back to
 * @property {ModuleRecord | undefined} root the first module of its cycle
 * @property {number} order when it began to wait
 * @property {number} pending how many modules it waits for
 * @property {ModuleRecord[]} parents the modules that wait for it
 * @property {Promise<undefined> | undefined} promise the promise of its evaluation
 * @property {object | undefined} namespace its namespace object
 * @property {object | undefined} marked what `require` gives for one with a default export
 * @property {object | undefined} deferred the one that evaluates it once read
 */

const modules = [];
const imports = [];
let nextOrder = 1;

runtime.START_MODULE((state) => state);

runtime.ADD_MODULE(
	(place, state, requests, names, slots, hasAwait, failure, failureName) => {
		const places = runtime.newObject(null, 0);
		for (let i = 0; i < names.length; i++) places[names[i]] = i;
		while (modules.length < place) runtime.push(modules, undefined);
		runtime.push(modules, {
			state,
			requests,
			names,
			slots,
			places,
			hasAwait,
			failure,
			failureName,
			status: UNLINKED,
			isFailed: false,
			error: undefined,
			depth: 0,
			ancestor: 0,
			root: undefined,
			order: NOT_ORDERED,
			pending: 0,
			parents: [],
			promise: undefined,
			namespace: undefined,
			marked: undefined,
			deferred: undefined
		});
	}
);

runtime.ADD_IMPORTS((place, names, places) => {
	const known = runtime.newObject(null, 0);
	for (let i = 0; i < names.length; i++) known[names[i]] = places[i];
	while (imports.length < place) runtime.push(imports, undefined);
	runtime.push(imports, known);
});

/**
 * Makes the functions and the variables of a module and those it needs.
 * @param {ModuleRecord} module the module
 * @returns {void}
 */
const link = (module) => {
	if (module.status !== UNLINKED) return;
	module.status = LINKED;
	const { requests } = module;
	for (let i = 0; i < requests.length; i++) {
		const place = requests[i];
		link(modules[place < 0 ? -1 - place : place]);
	}
	runtime.resume(module.state, 0, undefined);
};

/**
 * @param {ModuleRecord[]} list some modules
 * @param {ModuleRecord} module a module
 * @returns {boolean} whether it is one of them
 */
const isIn = (list, module) => {
	for (let i = 0; i < list.length; i++) if (list[i] === module) return true;
	return false;
};

/**
 * Finds what a deferred module needs that cannot run at once, as it awaits.
 * @param {ModuleRecord} asked the module
 * @param {ModuleRecord[]} seen the modules looked at
 * @param {ModuleRecord[]} into where they go
 * @returns {ModuleRecord[]} them
 */
const gatherAsync = (asked, seen, into) => {
	// One of a cycle is done only once the whole cycle is.
	const module = asked.root === undefined ? asked : asked.root;
	if (
		isIn(seen, module) ||
		module.status === EVALUATING ||
		module.status === EVALUATED
	) {
		return into;
	}
	runtime.push(seen, module);
	if (module.hasAwait || module.status === EVALUATING_ASYNC) {
		if (!isIn(into, module)) runtime.push(into, module);
		return into;
	}
	const { requests } = module;
	for (let i = 0; i < requests.length; i++) {
		if (requests[i] >= 0) gatherAsync(modules[requests[i]], seen, into);
	}
	return into;
};

/**
 * @param {ModuleRecord} module a module that awaits, or waits for one that does
 * @returns {void}
 */
const executeAsync = (module) => {
	const promise = newPromise();
	performThen(
		promise,
		() => {
			fulfillModule(module);
		},
		(error) => {
			rejectModule(module, error);
		},
		undefined,
		undefined
	);
	advanceFunction(
		{ advance: advanceFunction, state: module.state, promise },
		0,
		undefined
	);
};

/**
 * `InnerModuleEvaluation`.
 * @param {ModuleRecord} module the module
 * @param {ModuleRecord[]} stack the modules whose cycle is still open
 * @param {number} count how many modules the walk found
 * @returns {number} how many it has found now
 */
const evaluateInner = (module, stack, count) => {
	if (module.status >= EVALUATING_ASYNC) {
		if (module.isFailed) throw module.error;
		return count;
	}
	if (module.status === EVALUATING) return count;
	module.status = EVALUATING;
	module.depth = count;
	module.ancestor = count;
	module.pending = 0;
	let found = count + 1;
	runtime.push(stack, module);
	const { requests } = module;
	const needed = [];
	for (let i = 0; i < requests.length; i++) {
		const place = requests[i];
		if (place < 0) {
			gatherAsync(modules[-1 - place], [], needed);
		} else if (!isIn(needed, modules[place])) {
			runtime.push(needed, modules[place]);
		}
	}
	for (let i = 0; i < needed.length; i++) {
		let required = needed[i];
		found = evaluateInner(required, stack, found);
		if (required.status === EVALUATING) {
			if (required.ancestor < module.ancestor) {
				module.ancestor = required.ancestor;
			}
		} else {
			required = required.root;
			if (required.isFailed) throw required.error;
		}
		if (required.order > 0) {
			module.pending++;
			runtime.push(required.parents, module);
		}
	}
	if (module.pending > 0 || module.hasAwait) {
		module.order = nextOrder++;
		if (module.pending === 0) executeAsync(module);
	} else {
		runtime.resume(module.state, 0, undefined);
	}
	if (module.ancestor === module.depth) {
		let last;
		do {
			last = stack[stack.length - 1];
			stack.length--;
			last.status = last.order === NOT_ORDERED ? EVALUATED : EVALUATING_ASYNC;
			last.root = module;
		} while (last !== module);
	}
	return found;
};

/**
 * `Evaluate`.
 * @param {ModuleRecord} asked a linked module
 * @returns {Promise<undefined>} settled once it is evaluated
 */
const evaluate = (asked) => {
	const module =
		asked.status >= EVALUATING_ASYNC && asked.root !== undefined
			? asked.root
			: asked;
	if (module.promise !== undefined) return module.promise;
	const promise = newPromise();
	module.promise = promise;
	const stack = [];
	try {
		evaluateInner(module, stack, 0);
	} catch (error) {
		for (let i = 0; i < stack.length; i++) {
			const failed = stack[i];
			failed.status = EVALUATED;
			failed.isFailed = true;
			failed.error = error;
			failed.root = failed;
		}
		rejectPromise(promise, error);
		return promise;
	}
	if (module.order === NOT_ORDERED) resolvePromise(promise, undefined);
	return promise;
};

/**
 * Finds the modules that can run as another one has.
 * @param {ModuleRecord} module the one that has
 * @param {ModuleRecord[]} into where they go, in the order they began to wait
 * @returns {void}
 */
const gatherReady = (module, into) => {
	const { parents } = module;
	for (let i = 0; i < parents.length; i++) {
		const parent = parents[i];
		if (isIn(into, parent) || parent.root.isFailed) continue;
		parent.pending--;
		if (parent.pending !== 0) continue;
		let at = into.length;
		runtime.push(into, parent);
		for (; at > 0 && into[at - 1].order > parent.order; at--) {
			into[at] = into[at - 1];
		}
		into[at] = parent;
		if (!parent.hasAwait) gatherReady(parent, into);
	}
};

/**
 * @param {ModuleRecord} module a module that ran to its end
 * @returns {void}
 */
const finishModule = (module) => {
	module.order = DONE;
	module.status = EVALUATED;
	if (module.promise !== undefined) resolvePromise(module.promise, undefined);
};

/**
 * `AsyncModuleExecutionFulfilled`.
 * @param {ModuleRecord} module a module that awaited
 * @returns {void}
 */
const fulfillModule = (module) => {
	if (module.status === EVALUATED) return;
	finishModule(module);
	const ready = [];
	gatherReady(module, ready);
	for (let i = 0; i < ready.length; i++) {
		const next = ready[i];
		if (next.status === EVALUATED) continue;
		if (next.hasAwait) {
			executeAsync(next);
			continue;
		}
		try {
			runtime.resume(next.state, 0, undefined);
		} catch (error) {
			rejectModule(next, error);
			continue;
		}
		finishModule(next);
	}
};

/**
 * `AsyncModuleExecutionRejected`.
 * @param {ModuleRecord} module a module that awaited, or waits for one that did
 * @param {unknown} error what that threw
 * @returns {void}
 */
const rejectModule = (module, error) => {
	if (module.status === EVALUATED) return;
	module.isFailed = true;
	module.error = error;
	module.status = EVALUATED;
	module.order = DONE;
	if (module.promise !== undefined) rejectPromise(module.promise, error);
	const { parents } = module;
	for (let i = 0; i < parents.length; i++) rejectModule(parents[i], error);
};

// Namespace objects: their data is the module, the second slot whether reading
// one evaluates that.

/**
 * @param {ModuleRecord} module a module
 * @param {boolean} isDeferred whether it is evaluated once the object is read
 * @returns {object} its namespace object
 */
const namespaceOf = (module, isDeferred) => {
	const known = isDeferred ? module.deferred : module.namespace;
	if (known !== undefined) return known;
	const namespace = runtime.newObject(null, CLASS_NAMESPACE);
	runtime.setData(namespace, module);
	runtime.setExtra(namespace, isDeferred);
	runtime.setObjectFlags(
		namespace,
		runtime.objectFlags(namespace) | HAS_HOOKS | NOT_EXTENSIBLE
	);
	if (isDeferred) module.deferred = namespace;
	else module.namespace = namespace;
	return namespace;
};

runtime.NEW_NAMESPACE((place, isDeferred) =>
	namespaceOf(modules[place], isDeferred)
);

/**
 * @param {ModuleRecord} asked a module
 * @param {ModuleRecord[]} seen the modules looked at
 * @returns {boolean} whether it can be evaluated with nothing to wait for
 */
const isReady = (asked, seen) => {
	const module = asked.root === undefined ? asked : asked.root;
	if (isIn(seen, module) || module.status === EVALUATED) return true;
	if (
		module.status === EVALUATING ||
		module.status === EVALUATING_ASYNC ||
		module.hasAwait
	) {
		return false;
	}
	runtime.push(seen, module);
	const { requests } = module;
	for (let i = 0; i < requests.length; i++) {
		const place = requests[i];
		if (!isReady(modules[place < 0 ? -1 - place : place], seen)) return false;
	}
	return true;
};

/**
 * @param {object} namespace a namespace object about to be read
 * @returns {ModuleRecord} its module, evaluated when that was deferred
 */
const moduleOf = (namespace) => {
	const module = runtime.dataOf(namespace);
	if (!runtime.extraOf(namespace)) return module;
	if (!isReady(module, [])) {
		throw new TypeError("Deferred module is not ready for sync execution");
	}
	const promise = evaluate(module);
	// Rejected.
	if (runtime.extraOf(promise) === 2) throw runtime.dataOf(promise);
	return module;
};

/**
 * @param {object} namespace a namespace object
 * @param {string | symbol} name a property's name
 * @returns {boolean} whether it is no export's name, whatever the module has
 */
const isPlainName = (namespace, name) =>
	typeof name === "symbol" || (name === "then" && runtime.extraOf(namespace));

/**
 * @param {ModuleRecord} module a module
 * @param {string} name one of the names it exports
 * @returns {unknown} the value of that export now
 */
const exportOf = (module, name) => {
	const slot = module.slots[module.places[name]];
	if (slot < 0) {
		const place = -1 - slot;
		return namespaceOf(modules[(place - (place % 2)) / 2], place % 2 === 1);
	}
	return runtime.checkReady(runtime.sharedAt(slot), name);
};

/**
 * @param {object} namespace a namespace object
 * @returns {string} what `Object.prototype.toString` calls it
 */
const tagOf = (namespace) =>
	runtime.extraOf(namespace) ? "Deferred Module" : "Module";

const WRITABLE_ENUMERABLE = 3;
const ENUMERABLE = 2;
const CONFIGURABLE = 4;
const HAS_WRITABLE = 16;
const HAS_ENUMERABLE = 32;
const HAS_CONFIGURABLE = 64;
const HAS_VALUE = 128;
const HAS_ACCESSOR = 0x300;

/**
 * @param {number} given a descriptor's attributes, and which fields it has
 * @param {number} flags a property's attributes, which cannot change
 * @returns {boolean} whether defining the one leaves the other as it is
 */
const agrees = (given, flags) =>
	(given & HAS_ACCESSOR) === 0 &&
	((given & HAS_WRITABLE) === 0 || (given & 1) === (flags & 1)) &&
	((given & HAS_ENUMERABLE) === 0 ||
		(given & ENUMERABLE) === (flags & ENUMERABLE)) &&
	((given & HAS_CONFIGURABLE) === 0 || (given & CONFIGURABLE) === 0);

const namespaceMethods = {
	getOwn(namespace, name) {
		if (isPlainName(namespace, name)) {
			if (name !== runtime.SYMBOL_TO_STRING_TAG()) return undefined;
			runtime.setFound(tagOf(namespace));
			return 0;
		}
		const module = moduleOf(namespace);
		if (!(name in module.places)) return undefined;
		runtime.setFound(exportOf(module, name));
		return WRITABLE_ENUMERABLE;
	},
	define(namespace, name, given, value) {
		if (isPlainName(namespace, name)) {
			return (
				name === runtime.SYMBOL_TO_STRING_TAG() &&
				agrees(given, 0) &&
				((given & HAS_VALUE) === 0 || value === tagOf(namespace))
			);
		}
		const module = moduleOf(namespace);
		if (!(name in module.places)) return false;
		const held = exportOf(module, name);
		return (
			agrees(given, WRITABLE_ENUMERABLE) &&
			((given & HAS_VALUE) === 0 || runtime.sameValue(value, held))
		);
	},
	has(namespace, name) {
		return isPlainName(namespace, name)
			? name === runtime.SYMBOL_TO_STRING_TAG()
			: name in moduleOf(namespace).places;
	},
	get(namespace, name) {
		if (isPlainName(namespace, name)) {
			return name === runtime.SYMBOL_TO_STRING_TAG()
				? tagOf(namespace)
				: undefined;
		}
		const module = moduleOf(namespace);
		return name in module.places ? exportOf(module, name) : undefined;
	},
	set() {
		return false;
	},
	remove(namespace, name) {
		return isPlainName(namespace, name)
			? name !== runtime.SYMBOL_TO_STRING_TAG()
			: !(name in moduleOf(namespace).places);
	},
	keys(namespace) {
		const { names } = moduleOf(namespace);
		const keys = [];
		for (let i = 0; i < names.length; i++) {
			if (!isPlainName(namespace, names[i])) runtime.push(keys, names[i]);
		}
		runtime.push(keys, runtime.SYMBOL_TO_STRING_TAG());
		return keys;
	},
	getPrototype() {
		return null;
	},
	setPrototype(namespace, prototype) {
		return prototype === null;
	},
	isExtensible() {
		return false;
	},
	preventExtensions() {
		return true;
	}
};
defineExotic(CLASS_NAMESPACE, namespaceMethods);

// Running and importing

runtime.RUN_MODULES((place) => {
	const module = modules[place];
	link(module);
	// What the host gets when the program still waits once its jobs are done.
	const exported = newPromise();
	runtime.PROGRAM_EXPORTS(exported);
	performThen(
		evaluate(module),
		() => {
			const namespace = namespaceOf(module, false);
			runtime.PROGRAM_EXPORTS(namespace);
			resolvePromise(exported, namespace);
		},
		(error) => {
			// Nobody waits for the program itself: the host is told.
			enqueue(fail, error, undefined, undefined, undefined);
		},
		undefined,
		undefined
	);
});

/**
 * `require` of a module: evaluates it at once.
 * @param {number} place the module's place
 * @returns {unknown} its namespace, or what it exports as `"module.exports"`
 */
const requireModule = (place) => {
	const module = modules[place];
	if (module.failure !== undefined) throw failureOf(module);
	link(module);
	if (module.status === EVALUATING) {
		throw withCode(
			new ErrorClass("Cannot require() ES Module in a cycle."),
			"ERR_REQUIRE_CYCLE_MODULE"
		);
	}
	if (!isReady(module, [])) {
		throw withCode(
			new ErrorClass(
				"require() cannot be used on an ESM graph with top-level await. Use import() instead."
			),
			"ERR_REQUIRE_ASYNC_MODULE"
		);
	}
	const promise = evaluate(module);
	// Rejected.
	if (runtime.extraOf(promise) === 2) throw runtime.dataOf(promise);
	if ("module.exports" in module.places) {
		return exportOf(module, "module.exports");
	}
	const namespace = namespaceOf(module, false);
	if (!("default" in module.places) || "__esModule" in module.places) {
		return namespace;
	}
	// Marked, as compiled modules are, for what reads a default export off one.
	if (module.marked === undefined) {
		const marked = runtime.newObject(null, 0);
		defineTag(marked, "Module");
		const { names } = module;
		let isMarked = false;
		const mark = () => {
			isMarked = true;
			runtime.defineData(marked, runtime.toKey("__esModule"), true, ENUMERABLE);
		};
		for (let i = 0; i < names.length; i++) {
			// In the order of a namespace's names.
			if (!isMarked && names[i] > "__esModule") mark();
			runtime.define(
				marked,
				runtime.toKey(names[i]),
				HAS_ACCESSOR | ENUMERABLE,
				() => exportOf(module, names[i]),
				undefined
			);
		}
		if (!isMarked) mark();
		module.marked = marked;
	}
	return module.marked;
};

/**
 * @param {Error} error an error
 * @param {string} code its code
 * @returns {Error} it with that
 */
const withCode = (error, code) => {
	error.code = code;
	return error;
};

/**
 * @param {ModuleRecord} module a module that cannot run
 * @returns {Error} why, the same each time
 */
const failureOf = (module) => {
	if (module.error === undefined) {
		const { failure } = module;
		module.error =
			module.failureName === "TypeError"
				? new TypeError(failure)
				: new SyntaxError(failure);
	}
	return module.error;
};

/**
 * @param {unknown} error an error
 * @returns {void}
 */
const fail = (error) => {
	throw error;
};

/**
 * @param {unknown} options the second argument of `import()`
 * @returns {string} the `type` attribute it asks for, `""` for none
 */
const typeOf = (options) => {
	if (options === undefined) return "";
	if (!runtime.isObject(options)) {
		throw new TypeError("The second argument of import() must be an object");
	}
	const attributes = options.with;
	if (attributes === undefined) return "";
	if (!runtime.isObject(attributes)) {
		throw new TypeError("The 'with' option of import() must be an object");
	}
	const names = runtime.ownKeys(attributes);
	const values = [];
	const kept = [];
	for (let i = 0; i < names.length; i++) {
		const name = names[i];
		if (typeof name === "symbol") continue;
		if (
			!runtime.getOwn(attributes, runtime.toKey(name)) ||
			(runtime.foundFlags() & ENUMERABLE) === 0
		) {
			continue;
		}
		const value = attributes[name];
		if (typeof value !== "string") {
			throw new TypeError(
				`Import attribute value must be a string, not ${show(value)}`
			);
		}
		runtime.push(kept, name);
		runtime.push(values, value);
	}
	let type = "";
	for (let i = 0; i < kept.length; i++) {
		if (kept[i] !== "type") {
			throw new TypeError(`Import attribute "${kept[i]}" is not supported`);
		}
		type = values[i];
	}
	return type;
};

/**
 * What `import()` does once it has returned.
 * @param {{ promise: Promise<object>, specifier: string, phase: number }} request the promise it returned, and what it was given
 * @param {ModuleRecord | undefined} module the module, `undefined` when nobody knew of it as the program was compiled
 * @returns {void}
 */
const load = ({ promise, specifier, phase }, module) => {
	try {
		if (module === undefined) {
			throw new TypeError(`Cannot find module '${specifier}'`);
		}
		if (module.failure !== undefined) throw failureOf(module);
		if (phase === PHASE_SOURCE) {
			throw new SyntaxError(
				`Source phase import object is not defined for module '${specifier}'`
			);
		}
		link(module);
	} catch (error) {
		rejectPromise(promise, error);
		return;
	}
	const isDeferred = phase === PHASE_DEFER;
	const needed = isDeferred ? gatherAsync(module, [], []) : [module];
	const wait = { remaining: needed.length };
	const finish = () => {
		resolvePromise(promise, namespaceOf(module, isDeferred));
	};
	if (needed.length === 0) finish();
	for (let i = 0; i < needed.length; i++) {
		performThen(
			evaluate(needed[i]),
			() => {
				wait.remaining--;
				if (wait.remaining === 0) finish();
			},
			(error) => {
				if (wait.remaining < 0) return;
				wait.remaining = -1;
				rejectPromise(promise, error);
			},
			undefined,
			undefined
		);
	}
};

runtime.IMPORT((specifier, options, referrer, phase) => {
	const promise = newPromise();
	try {
		const text = `${specifier}`;
		const type = typeOf(options);
		const known = imports[referrer];
		// Code of an `eval` called otherwise than by that name knows no module.
		const place =
			known === undefined
				? undefined
				: known[type === "" ? text : `${type}\n${text}`];
		enqueue(
			load,
			{ promise, specifier: text, phase },
			place === undefined ? undefined : modules[place],
			undefined,
			runtime.ASYNC_CONTEXT()
		);
	} catch (error) {
		rejectPromise(promise, error);
	}
	return promise;
});

runtime.REGISTER_MODULE((place, module) => {
	const register = runtime.REGISTER();
	register(place, () => requireModule(module), null);
});
