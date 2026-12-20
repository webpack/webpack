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
console.log(foo(1, ...[, 2, ,], 3));
console.log(new Box(1, ...[, 2, ,], 3).value);
var events = "";
function step(value) {
	events += value;
	return value;
}
console.log(foo(1, ...[, step(2), ,], step(3)), events);
console.log(foo(...[,]), String(...[,]), Number(...[,]));
var dense = Array(...[,]);
console.log(dense.length, 0 in dense);
var copied = [...[, ,]];
console.log(copied.length, Object.keys(copied).join());
var own = { ...[, 2, ,] };
console.log(Object.keys(own).join(), own[1]);
console.log(foo(1, ...[, /* retained */ 2, ,], 3));
console.log(foo(1, ...([, 2, ,]), 3));
console.log(Math.max(...([6, 7])));
console.log(foo(...[, 2, ,], ...[3]));
(function () {})(...[, step(4), ,]);
console.log(events);
console.log(
	(function () {
		return 7;
	})(...[, step(5), ,])
);
console.log(Object.keys(Array.of(...[, ,])).join());
console.log([0].concat([1], ...[, 2, ,]).join());
(function () {})(...[, step(6), ,], /* retained argument */ step(7));
try {
	class MissingBase extends Array(...[,])[0] {}
} catch (error) {
	console.log(error.name);
}
try {
	class PrimitiveBase extends String(...[,]) {}
} catch (error) {
	console.log(error.name);
}
