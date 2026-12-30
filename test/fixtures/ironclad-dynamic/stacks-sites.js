// What call sites tell of a call: its function and what that was called on.
// Outside strict mode, which hides both.

const sitesOf = (tell) => {
	Error.prepareStackTrace = (error, sites) => sites.map(tell);
};
const last = () => new Error("sites").stack[1];

function Shape(sides) {
	this.sides = sides;
}
Shape.prototype.ask = function () {
	return last();
};
class Square extends Shape {}
const object = {
	ask() {
		return last();
	},
	get asked() {
		return last();
	}
};
function alone() {
	return last();
}

exports.receivers = () => {
	sitesOf((site) => site.getThis());
	const shape = new Shape(3);
	return [
		shape.ask() === shape,
		alone() === globalThis,
		object.ask() === object
	];
};
exports.functions = () => {
	sitesOf((site) => site.getFunction());
	return [
		new Shape(3).ask() === Shape.prototype.ask,
		alone() === alone,
		[1].map(alone)[0] === alone
	];
};
exports.types = () => {
	sitesOf((site) => [
		site.getTypeName(),
		site.getMethodName(),
		site.isToplevel()
	]);
	return [
		new Shape(3).ask(),
		new Square(4).ask(),
		object.ask(),
		object.asked,
		alone.call(1),
		alone.call("text"),
		alone.call([]),
		alone.call(new Proxy({}, {}))
	].map(([type]) => type);
};
exports.strict = () => {
	"use strict";
	sitesOf((site) => [site.getThis(), site.getFunction(), site.getTypeName()]);
	const inner = {
		ask() {
			"use strict";
			return last();
		}
	};
	return inner.ask();
};
exports.refused = () => {
	sitesOf((site) => site);
	const site = last();
	const outcomes = [];
	for (const on of [{}, 1, undefined, new Proxy(site, {})]) {
		try {
			site.getLineNumber.call(on);
			outcomes.push("read");
		} catch (err) {
			outcomes.push(err instanceof TypeError);
		}
	}
	return outcomes;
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
