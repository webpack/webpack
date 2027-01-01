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
