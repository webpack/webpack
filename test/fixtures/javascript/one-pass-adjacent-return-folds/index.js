"use strict";

function choose(test, callback, first, second) {
	if (test) return callback(first);
	return callback(second);
}

function shared(test, effect) {
	if (test) return this;
	return (effect(), this);
}

function chain(test, other, effect, alternate) {
	if (test) return effect();
	if (other) return effect();
	return alternate();
}

function elseShared(test, effect) {
	if (test) {
		return this;
	} else {
		return (effect(), this);
	}
}

function comments(test, other, callback) {
	if (test) {
		/*! @license return choice branch */
		return callback(1);
	}
	/*! @license return choice middle */
	if (other) return callback(2);
	return callback(3);
}

function commentsElse(test, callback) {
	if (test) {
		return callback(4);
	} else {
		return callback(5);
		/*! @preserve return choice tail */
	}
}

function callback(value) {
	console.log("callback", value);
	return value;
}

function effect() {
	console.log("effect");
}

console.log(choose(true, callback, 1, 2), choose(false, callback, 1, 2));
var receiver = {};
console.log(
	shared.call(receiver, true, effect) === receiver,
	shared.call(receiver, false, effect) === receiver,
	elseShared.call(receiver, true, effect) === receiver,
	elseShared.call(receiver, false, effect) === receiver
);
chain(false, true, effect, callback);
chain(false, false, effect, callback);
comments(console.test, console.other, callback);
commentsElse(console.test, callback);
