/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Code made from strings: `eval`, `Function` and the constructors of generator
 * and async functions. `dynamic/evaluator.js` compiles it where the program is
 * linked with that, and `dynamic/interpreter.js` runs it.
 */

const {
	CONFIGURABLE,
	defineConstructor,
	defineGlobal,
	defineValue
} = require("./define");
const { EvalError, RangeError, SyntaxError } = require("./errors");

const MAKES_THIS = 256;
// The places among the intrinsics of the prototypes of functions, by their kind.
const FUNCTION_PROTOTYPE = 1;
const GENERATORS = 306;
const ASYNC_KINDS = 307;
const ASYNC_GENERATORS = 308;

// Its place among the intrinsics.
const COMPILE_SOURCE = 304;

/**
 * Compiles a source in a realm of its own, where nothing the program changed
 * is seen.
 * @param {string} name the function of the evaluator that does it
 * @param {unknown[]} args its arguments
 * @returns {unknown} the code, or what is wrong with the source
 */
const compile = (name, args) => {
	// Where that is asked for, for the calls of the code: see `stacks.js`.
	const trace = runtime.traceHook();
	const frames =
		trace === undefined ? undefined : trace(undefined, args, false);
	const origin = frames === undefined ? undefined : { frames, ahead: 0 };
	if (!runtime.canEvaluate()) {
		throw new EvalError(
			"Code generation from strings needs a program compiled with `evaluates`"
		);
	}
	let realm = runtime.EVALUATOR_REALM();
	if (realm === undefined) {
		realm = runtime.makeRealm(1);
		runtime.EVALUATOR_REALM(realm);
	}
	const room = runtime.widenStack();
	try {
		return runtime.callWithin(
			realm,
			runtime.intrinsicOf(realm, COMPILE_SOURCE),
			[name, args, origin]
		);
	} finally {
		runtime.narrowStack(room);
	}
};

// What evaluates the code being compiled.
let evaluating;
const maker = {
	newCode: (source, constants, words, fields, ahead) => {
		if (evaluating !== undefined) evaluating.ahead = ahead;
		runtime.push(constants, evaluating);
		return runtime.newCode(source, constants, words, fields);
	},
	hole: runtime.hole(),
	tellsPlaces: false
};
runtime.COMPILE_SOURCE((name, args, origin) => {
	const evaluator = require("../evaluator");

	maker.tellsPlaces = origin !== undefined;
	evaluator.useMaker(maker);
	evaluating = origin;
	try {
		return runtime.callArray(evaluator[name], undefined, args);
	} finally {
		evaluating = undefined;
	}
});

/**
 * @param {unknown} code what the evaluator gave: code, what is wrong with a source, or `undefined` when that nests too deep
 * @param {unknown} scope the scope around it
 * @param {unknown} receiver what `this` is
 * @param {boolean=} isDirect whether a direct `eval` runs it, which `findCall` passes over
 * @returns {unknown} what running it gives
 */
const run = (code, scope, receiver, isDirect = false) => {
	if (typeof code === "string") throw new SyntaxError(code);
	if (code === undefined) {
		throw new RangeError("Maximum call stack size exceeded");
	}
	const made = runtime.newInterpreted(code, scope, "");
	if (isDirect) runtime.setExtra(made, true);
	return runtime.call(made, receiver);
};

const { eval: evaluate } = {
	eval(text) {
		if (typeof text !== "string") return text;
		return run(
			compile("compileCode", [text, false, undefined, 0, undefined]),
			0,
			runtime.GLOBAL_OBJECT()
		);
	}
};
defineGlobal("eval", evaluate);

runtime.DIRECT_EVAL(
	(callee, receiver, args, scope, scopes, base, namespaces) => {
		if (callee !== evaluate) {
			return runtime.callArray(callee, receiver, args);
		}
		const text = args[0];
		if (typeof text !== "string") return text;
		return run(
			compile("compileCode", [text, false, scopes, base, namespaces]),
			scope,
			undefined,
			true
		);
	}
);

runtime.EVALUATE_SCRIPT((text) =>
	run(
		compile("compileCode", [text, true, undefined, 0, undefined]),
		0,
		runtime.GLOBAL_OBJECT()
	)
);

/**
 * `CreateDynamicFunction`.
 * @param {Function} constructor the constructor called
 * @param {Function | undefined} newTarget what `new.target` is in it
 * @param {number} place the place among the intrinsics of its functions' prototype
 * @param {string} prefix what a function of its kind starts with
 * @param {unknown[]} args its parameters, then its body
 * @returns {Function} the function
 */
const makeFunction = (constructor, newTarget, place, prefix, args) => {
	let parameters = "";
	const last = args.length - 1;
	for (let i = 0; i < last; i++) {
		const text = runtime.toText(args[i]);
		parameters += i === 0 ? text : `,${text}`;
	}
	const body = last < 0 ? "" : runtime.toText(args[last]);
	const made = run(
		compile("compileFunction", [prefix, parameters, body]),
		0,
		undefined
	);
	if (newTarget !== undefined && newTarget !== constructor) {
		runtime.setPrototype(
			made,
			runtime.getPrototype(runtime.createFrom(newTarget, place, 0))
		);
	}
	return made;
};

const FunctionClass = function (...args) {
	return makeFunction(
		FunctionClass,
		new.target,
		FUNCTION_PROTOTYPE,
		"function",
		args
	);
};
defineConstructor("Function", 1, FunctionClass, runtime.FUNCTION_PROTOTYPE());

/**
 * Defines a constructor no global names, which its functions' prototype has.
 * @param {string} name its name
 * @param {Function} constructor it
 * @param {number} place the place among the intrinsics of that prototype
 * @param {object} sample a function of its kind
 * @returns {void}
 */
const defineKind = (name, constructor, place, sample) => {
	const prototype = runtime.getPrototype(sample);
	runtime.setIntrinsic(place, prototype);
	runtime.setObjectFlags(
		constructor,
		runtime.objectFlags(constructor) | MAKES_THIS
	);
	runtime.setPrototype(constructor, FunctionClass);
	defineValue(constructor, "length", 1, CONFIGURABLE);
	defineValue(constructor, "name", name, CONFIGURABLE);
	defineValue(constructor, "prototype", prototype, 0);
	defineValue(prototype, "constructor", constructor, CONFIGURABLE);
};

const GeneratorFunction = function (...args) {
	return makeFunction(
		GeneratorFunction,
		new.target,
		GENERATORS,
		"function*",
		args
	);
};
defineKind("GeneratorFunction", GeneratorFunction, GENERATORS, function* () {
	yield;
});

const AsyncFunction = function (...args) {
	return makeFunction(
		AsyncFunction,
		new.target,
		ASYNC_KINDS,
		"async function",
		args
	);
};
defineKind("AsyncFunction", AsyncFunction, ASYNC_KINDS, async () => {});

const AsyncGeneratorFunction = function (...args) {
	return makeFunction(
		AsyncGeneratorFunction,
		new.target,
		ASYNC_GENERATORS,
		"async function*",
		args
	);
};
defineKind(
	"AsyncGeneratorFunction",
	AsyncGeneratorFunction,
	ASYNC_GENERATORS,
	async function* () {
		yield;
	}
);
