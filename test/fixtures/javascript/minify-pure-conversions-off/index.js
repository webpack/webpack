function unusedClass(base) {
	class X extends base {}
}
function unusedComparison(value) {
	value == 1;
}
const base = new Proxy(function () {}, {
	get(target, key) {
		if (key === "prototype") console.log("prototype");
		return Reflect.get(target, key);
	}
});
try {
	unusedClass(1);
	console.log("no error");
} catch (error) {
	console.log(error.name);
}
unusedClass(base);
unusedComparison({
	valueOf() {
		console.log("valueOf");
		return 1;
	}
});
try {
	(() => {
		value;
		let value = 1;
	})();
	console.log("no error");
} catch (error) {
	console.log(error.name);
}
function isUndefined(value) {
	return typeof value === "undefined";
}
console.log(isUndefined(void 0), isUndefined({}));
// A native constructor and a well-known symbol run nothing in a class unread,
// and a name a pattern sets is read past its dead zone.
function runsNothing(source) {
	class Extended extends Error {}
	class Keyed {
		async *[Symbol.asyncIterator]() {}
	}
	let { env, list: [first] = [] } = source;
	env;
	first;
}
runsNothing({ env: 1, list: [2] });
// A numeric constant and a name set before the function reading it run nothing.
function readsConstants(source) {
	let first = true;
	const { checks } = source;
	return function () {
		Math.PI / 180;
		first || checks;
		first = false;
		return first;
	};
}
console.log(readsConstants({})());
