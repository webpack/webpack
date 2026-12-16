globalThis.addBeforeReturn = function (counter) {
	globalThis.counter = counter;
	var value = 5;
	return (value += --globalThis.counter);
};
globalThis.logUpdated = function (value) {
	console.log(value);
	return value;
};
globalThis.addBeforeCall = function (input) {
	var value = 2;
	return globalThis.logUpdated((value += input));
};
globalThis.keepWrite = function () {
	globalThis.readAfter = () => value;
	var value = 2;
	return globalThis.logUpdated((value += 3));
};

console.log(globalThis.addBeforeReturn(3));
console.log(globalThis.addBeforeCall("3"));
console.log(globalThis.keepWrite(), globalThis.readAfter());
