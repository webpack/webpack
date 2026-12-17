function foo() {
	var result = arguments.length + ":";
	for (var index = 0; index < arguments.length; index++) {
		result += String(arguments[index]) + ",";
	}
	return result;
}
function Box() {
	this.value = foo.apply(null, arguments);
}
Array.prototype[0] = 7;
console.log(foo(1, ...[, 2, ,], 3));
console.log(new Box(1, ...[, 2, ,], 3).value);
delete Array.prototype[0];
var events = "";
Object.defineProperty(Object.prototype, "2", {
	configurable: true,
	get: function () {
		events += "get;";
		return 9;
	}
});
console.log(foo(1, ...[, 2, ,], 3), events);
delete Object.prototype[2];
var original = Array.prototype[Symbol.iterator];
Array.prototype[Symbol.iterator] = function* () {
	yield 8;
};
console.log(foo(1, ...[, 2, ,], 3));
console.log(new Box(1, ...[, 2, ,], 3).value);
Array.prototype[Symbol.iterator] = original;
