(function (...list) {
	console.log(list.push(1), list);
})(0);
function several() {
	(function (...list) {
		console.log(list.concat(1));
	})(0, "x", -1, true);
}
several();
several();
function afterParam() {
	return (function (first, ...list) {
		return first + list.join();
	})(1, 2, 3);
}
console.log(afterParam());
function inLoop() {
	(function (...list) {
		for (var i = 0; i < 2; i++) console.log(list.push(i));
	})(0);
}
inLoop();
inLoop();
function inClosure() {
	return (function (...list) {
		return function () {
			return list.push(1);
		};
	})(0);
}
var push = inClosure();
console.log(push(), push());
function shorthand() {
	(function (...list) {
		console.log({ list });
	})(0);
}
shorthand();
shorthand();
function deleted() {
	(function (...list) {
		console.log(delete list);
	})(0);
}
deleted();
deleted();
function passedName(name) {
	(function (...list) {
		console.log(list);
	})(name);
}
passedName(1);
passedName(1);
function typed() {
	(function (...list) {
		console.log(typeof list);
	})(0);
}
typed();
typed();
