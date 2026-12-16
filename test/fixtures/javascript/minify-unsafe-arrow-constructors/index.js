globalThis.constructed = new ((function () {}))();
globalThis.duplicate = function (value, value) {
	return value;
};
console.log(typeof globalThis.constructed, globalThis.duplicate(1, 2));

globalThis.selectConstructors = function (flag) {
	console.log(typeof new (flag ? function () {} : function () {})());
	console.log(typeof new (console.log("before"), function () {})());
	console.log(typeof new (flag || function () {})());
	console.log(typeof new (!flag && function () {})());
	console.log(typeof new (globalThis.selected = function () {})());
};
globalThis.selectConstructors(false);
