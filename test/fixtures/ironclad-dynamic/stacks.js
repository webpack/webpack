"use strict";

// Where errors were made, as far as the calls of this file tell.

/**
 * @param {() => unknown} run what throws
 * @returns {string[]} the lines of the error's stack up to the last call in this file
 */
const linesOf = (run) => {
	let stack = "";
	try {
		run();
	} catch (err) {
		({ stack } = err);
	}
	return trim(stack);
};

const trim = (stack) => {
	const lines = String(stack).split("\n");
	const kept = lines
		.map((line) =>
			line.replace(/(\(|at |async )[^(]*?stacks\.js:/, "$1stacks.js:")
		)
		.filter((line) => !/\bnode:|\bwrapped\b/.test(line));
	let last = kept.length;
	while (last > 0 && !kept[last - 1].includes("stacks.js:")) last--;
	return last === 0 ? kept.slice(0, 1) : kept.slice(0, last);
};

function thrower() {
	throw new Error("thrown");
}
const arrow = () => thrower();
function nested(depth) {
	if (depth === 0) {
		return arrow();
	}
	return nested(depth - 1) + 1;
}

exports.nested = () => linesOf(() => nested(3));
exports.limit = () => linesOf(() => nested(30));

class Shape {
	constructor(sides) {
		if (sides < 3) throw new RangeError("too few");
		this.sides = sides;
	}
	area() {
		return this.compute();
	}
	compute() {
		throw new Error("no area");
	}
	static of(sides) {
		return new Shape(sides);
	}
	get name() {
		throw new Error("no name");
	}
	set name(value) {
		throw new Error(`not ${value}`);
	}
	#hidden() {
		return thrower();
	}
	show() {
		return this.#hidden();
	}
	[`com${"puted"}`]() {
		thrower();
	}
	field = () => {
		throw new Error("field");
	};
	*[Symbol.iterator]() {
		yield 1;
		thrower();
	}
}
class Square extends Shape {
	constructor() {
		super(4);
	}
}
class Line extends Shape {
	constructor() {
		super(2);
	}
}
exports.method = () => linesOf(() => new Shape(4).area());
exports.inherited = () => {
	const square = new Square();
	return linesOf(() => square.area());
};
exports.constructed = () => linesOf(() => Shape.of(1));
exports.derived = () => linesOf(() => new Line());
exports.getter = () => linesOf(() => new Shape(3).name);
exports.setter = () =>
	linesOf(() => {
		new Shape(3).name = "square";
	});
exports.privateMethod = () => linesOf(() => new Shape(3).show());
exports.computed = () => linesOf(() => new Shape(3).computed());
exports.field = () => linesOf(() => new Shape(3).field());

const object = {
	plain() {
		throw new Error("plain");
	},
	arrow: () => {
		throw new Error("arrow");
	},
	func: function () {
		throw new Error("func");
	},
	named: function other() {
		throw new Error("named");
	},
	get value() {
		throw new Error("value");
	},
	toString() {
		throw new Error("toString");
	}
};
object.added = function () {
	throw new Error("added");
};
object.alias = object.plain;
object.list = (item) => [item];
exports.objectMethod = () => linesOf(() => object.plain());
exports.objectArrow = () => linesOf(() => object.arrow());
exports.objectFunction = () => linesOf(() => object.func());
exports.objectNamed = () => linesOf(() => object.named());
exports.objectGetter = () => linesOf(() => object.value);
exports.objectAdded = () => linesOf(() => object.added());
exports.objectAlias = () => linesOf(() => object.alias());
exports.detached = () => {
	const { plain } = object;
	return linesOf(() => plain());
};
exports.toText = () => linesOf(() => `${object}`);

function Old() {
	this.kind = "old";
}
Old.prototype.fail = function () {
	throw new Error("old");
};
Old.make = function () {
	throw new Error("make");
};
exports.prototypeMethod = () => linesOf(() => new Old().fail());
exports.ownFunction = () => linesOf(() => Old.make());

// What the runtime throws.
exports.nullRead = () =>
	linesOf(() => {
		const missing = null;
		return missing.name;
	});
exports.nullWrite = () =>
	linesOf(() => {
		const missing = undefined;
		missing.name = 1;
	});
exports.nullIndex = () =>
	linesOf(() => {
		const missing = undefined;
		return missing["a b"];
	});
exports.notFunction = () =>
	linesOf(() => {
		const holder = { inner: {} };
		holder.inner.missing();
	});
exports.notFunctionAlone = () =>
	linesOf(() => {
		const value = 1;
		value();
	});
exports.notConstructor = () =>
	linesOf(() => {
		const arrowed = () => 1;
		return [1, new arrowed()];
	});
exports.notDefined = () => linesOf(() => 1 + absent);
exports.constant = () =>
	linesOf(() => {
		const fixed = 1;
		fixed = 2;
	});
exports.notIterable = () =>
	linesOf(() => {
		for (const item of 5) return item;
	});
exports.notDestructured = () =>
	linesOf(() => {
		const { name } = null;
		return name;
	});
exports.symbolText = () => linesOf(() => `a${Symbol("b")}`);
exports.uninitialized = () =>
	linesOf(() => {
		const read = () => later;
		read();
		let later = 1;
	});
exports.badArray = () => linesOf(() => new Array(-1));
exports.badIn = () => linesOf(() => "a" in "b");
exports.classCall = () => linesOf(() => Shape());

// Calls that go through built-in functions.
exports.mapped = () => linesOf(() => [1, 2].map((item) => item.a.b));
exports.sorted = () =>
	linesOf(() =>
		[2, 1].sort(function compare() {
			return thrower();
		})
	);
exports.parsed = () => linesOf(() => JSON.parse("{"));
exports.replaced = () => linesOf(() => "a".replace("a", () => thrower()));
exports.called = () =>
	linesOf(() => {
		thrower.call(undefined);
	});
exports.applied = () => linesOf(() => Reflect.apply(thrower, undefined, []));
exports.constructedPromise = () => {
	let found;
	return (
		new Promise(() => {
			found = trim(new Error("made").stack);
		}) && found
	);
};
exports.generated = () => {
	const shape = new Shape(3);
	return linesOf(() => {
		for (const item of shape) if (item === 2) return;
	});
};
exports.nextOf = () => {
	function* count() {
		yield thrower();
	}
	return linesOf(() => count().next());
};

// Expressions over several lines.
exports.lines = () =>
	linesOf(() => {
		const value = {
			first: 1,
			second: [1, thrower()]
		};
		return value;
	});
exports.chained = () =>
	linesOf(() =>
		object
			.list((item) => item)
			.filter(Boolean)
			.missing()
			.map(Number)
	);
exports.immediate = () =>
	linesOf(() => {
		(function () {
			(() => {
				thrower();
			})();
		})();
	});
exports.rethrown = () => {
	let first;
	return linesOf(() => {
		try {
			thrower();
		} catch (err) {
			first = err;
			throw first;
		}
	});
};
exports.inFinally = () =>
	linesOf(() => {
		try {
			thrower();
		} finally {
			object.count = 1;
		}
	});

// Asynchronous functions.
const wait = () => new Promise((resolve) => setTimeout(resolve, 1));
async function deep() {
	await wait();
	throw new Error("deep");
}
async function middle() {
	const value = await deep();
	return value;
}
exports.awaited = async () => {
	try {
		await middle();
	} catch (err) {
		return trim(err.stack);
	}
};
exports.awaitedMethod = async () => {
	const service = {
		async load() {
			await null;
			return thrower();
		}
	};
	class Client {
		async get() {
			return await service.load();
		}
	}
	try {
		await new Client().get();
	} catch (err) {
		return trim(err.stack);
	}
};
exports.awaitedAtOnce = async () => {
	async function now() {
		throw new Error("now");
	}
	try {
		await now();
	} catch (err) {
		return trim(err.stack);
	}
};
exports.afterThen = async () => {
	const load = async () => {
		await Promise.resolve(1).then(() => thrower());
	};
	try {
		await load();
	} catch (err) {
		return trim(err.stack);
	}
};

// V8's own interface.
exports.captured = () => {
	const target = {};
	function make() {
		Error.captureStackTrace(target);
	}
	make();
	return [trim(target.stack), Object.keys(target)];
};
exports.capturedUntil = () => {
	const target = { name: "Target", message: "text" };
	function outer() {
		inner();
	}
	function inner() {
		Error.captureStackTrace(target, inner);
	}
	outer();
	return trim(target.stack);
};
exports.capturedNowhere = () => {
	const target = {};
	Error.captureStackTrace(target, function never() {});
	return target.stack;
};
class Custom extends Error {
	constructor(message) {
		super(message);
		this.name = "Custom";
		this.code = 1;
	}
}
exports.customError = () =>
	linesOf(() => {
		throw new Custom("own");
	});
exports.customCaptured = () => {
	class Exact extends Error {
		constructor(message) {
			super(message);
			this.name = "Exact";
			Error.captureStackTrace(this, this.constructor);
		}
	}
	return linesOf(() => {
		throw new Exact("own");
	});
};
exports.limits = () => {
	const before = Error.stackTraceLimit;
	const counts = [];
	for (const limit of [0, 1, 3, 2.9, 25, -1, NaN, Infinity, "2", undefined]) {
		Error.stackTraceLimit = limit;
		const lines = linesOf(() => nested(40));
		counts.push(lines.length);
	}
	Error.stackTraceLimit = before;
	return counts;
};
const prepared = (prepare, run) => {
	const before = Error.prepareStackTrace;
	Error.prepareStackTrace = prepare;
	try {
		return run();
	} finally {
		Error.prepareStackTrace = before;
	}
};
exports.prepared = () =>
	prepared(
		(error, sites) =>
			`${error.message} ${sites
				.slice(0, 2)
				.map(
					(site) =>
						`${site.getFunctionName()} ${site.getLineNumber()}:${site.getColumnNumber()} ${site.isConstructor()} ${site.isNative()} ${site.isEval()} ${site.isAsync()}`
				)
				.join(", ")}`,
		() => {
			function outer() {
				return new Error("sites").stack;
			}
			return outer();
		}
	);
exports.preparedFile = () =>
	prepared(
		(error, sites) => sites[0].getFileName().replace(/^.*[\\/]/, ""),
		() => new Error("file").stack
	);
exports.preparedLate = () => {
	const error = new Error("late");
	const text = prepared(
		(err, sites) => [err === error, Array.isArray(sites), sites.length > 0],
		() => error.stack
	);
	return [text, error.stack];
};
exports.preparedText = () =>
	prepared(
		(error, sites) =>
			trim(
				sites
					.slice(0, 3)
					.map((site) => `at ${site}`)
					.join("\n")
			),
		() => {
			try {
				return new Shape(3).show();
			} catch (err) {
				return err.stack;
			}
		}
	);
exports.changedMessage = () => {
	const error = new Error("before");
	error.message = "after";
	const [first] = error.stack.split("\n");
	error.message = "last";
	return [first, error.stack.split("\n")[0]];
};
exports.written = () => {
	const error = new Error("text");
	error.stack = "mine";
	return error.stack;
};

// Jest gives errors a stack of its own, and a longer one.
const natively = (run) => {
	const wrapped = async () => {
		const { prepareStackTrace, stackTraceLimit } = Error;
		Error.prepareStackTrace = undefined;
		Error.stackTraceLimit = 10;
		try {
			return await run();
		} finally {
			Error.prepareStackTrace = prepareStackTrace;
			Error.stackTraceLimit = stackTraceLimit;
		}
	};
	return wrapped;
};
for (const name of Object.keys(exports)) {
	exports[name] = natively(exports[name]);
}

// What the program puts among the globals is its own: no proxy there is asked.
exports.globalsOfTheProgram = () => {
	const asked = [];
	const watch = (/** @type {EXPECTED_ANY} */ target) =>
		new Proxy(target, {
			ownKeys(object) {
				asked.push("ownKeys");
				return Reflect.ownKeys(object);
			}
		});
	globalThis.watchedObject = watch({ a: 1 });
	globalThis.watchedFunction = watch(Array.from);
	try {
		return [linesOf(() => JSON.parse("{")).length > 0, asked];
	} finally {
		delete globalThis.watchedObject;
		delete globalThis.watchedFunction;
	}
};
