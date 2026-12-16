globalThis.constructed = new ((function () {}))();
globalThis.duplicate = function (value, value) {
	return value;
};
console.log(typeof globalThis.constructed, globalThis.duplicate(1, 2));
