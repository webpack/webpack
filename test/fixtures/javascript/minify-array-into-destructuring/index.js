globalThis.readArrayOnce = function () {
	var array = [{ value: console.log("initializer") }];
	var [{ value: array = console.log("default") }] = array;
};
globalThis.readArrayTwice = function () {
	var array = [{ value: 8 }];
	globalThis.previous = () => array;
	var [{ value: array }] = array;
	return array;
};
globalThis.readFailedPattern = function () {
	try {
		var array = [null];
		var [{ value: array }] = array;
	} catch {
		console.log(array[0]);
	}
};

globalThis.readArrayOnce();
console.log(globalThis.readArrayTwice(), globalThis.previous());
globalThis.readFailedPattern();
