"use strict";
const tryIt = (f) => {
	try {
		return f();
	} catch (e) {
		return `${e.name}: ${e.message}`;
	}
};
exports.shape = () => {
	const e = new TypeError("m", { cause: 5 });
	return [
		e.message,
		e.cause,
		Object.getOwnPropertyNames(e)
			.filter((x) => x !== "stack")
			.sort(),
		e instanceof Error,
		`${e}`,
		Object.getPrototypeOf(TypeError) === Error,
		TypeError.length,
		"cause" in new Error("x"),
		"message" in Object.getOwnPropertyDescriptors(new Error())
	];
};
exports.aggregate = () => {
	const e = new AggregateError(new Set([1, 2]), "m");
	return [e.errors, e.message, AggregateError.length];
};
exports.text = () => [
	Error.prototype.toString.call({ name: "N", message: "m" }),
	Error.prototype.toString.call({}),
	Error.prototype.toString.call({ name: "", message: "x" }),
	tryIt(() => Error.prototype.toString.call(1))
];
exports.subclass = () => {
	class Mine extends RangeError {
		constructor(m) {
			super(m);
			this.name = "Mine";
			Error.captureStackTrace(this, Mine);
		}
	}
	const e = new Mine("x");
	return [`${e}`, e instanceof RangeError, e.stack.split("\n")[0]];
};
exports.messages = () => [
	tryIt(() => undefined.a),
	tryIt(() => {
		null.a = 1;
	}),
	tryIt(() => {
		const a = 1;
		a = 2;
	}),
	tryIt(() => {
		class Foo {}
		const f = Object.freeze(new Foo());
		f.x = 1;
	}),
	tryIt(() => {
		({
			get a() {
				return 1;
			}
		}).a = 1;
	}),
	tryIt(() => `${Symbol("q")}`),
	tryIt(() => 1 in 1),
	tryIt(() => ({}) instanceof 1)
];
