function values(first, second, firstValue, secondValue) {
	return (function () {
		if (first) return firstValue;
		if (second) return secondValue;
	})();
}
console.log(
	values(true, true, "first", "second"),
	values(false, true, "first", "second"),
	values(false, false, "first", "second")
);
function ownContext(first, second) {
	return (function () {
		if (first) return this;
		if (second) return arguments;
	})();
}
console.log(ownContext.call({}, true, false) === globalThis);
console.log(ownContext(false, true).length);
function withAlternate(first, second) {
	return (function () {
		if (first) return 1;
		if (second) return 2;
		else return 3;
	})();
}
console.log(withAlternate(false, false));
