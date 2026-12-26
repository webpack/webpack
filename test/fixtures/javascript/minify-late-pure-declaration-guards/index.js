var log = [];
function record(value) {
	log.push(value);
}
function effectReturn() {
	var value = {
		get value() {
			record("get");
			return 3;
		}
	}.value;
	return value;
}
effectReturn();
function throwingUnary() {
	var value = (record("before-bigint"), +1n);
	return value;
}
try {
	throwingUnary();
} catch (error) {
	record(error.name + ":" + error.message);
}
function lexical() {
	try {
		var before = cell;
		return before;
	} finally {
		record("finally");
	}
	let cell = 1;
}
try {
	lexical();
} catch (error) {
	record(error.name);
}
function captures() {
	var cell = 0;
	function read() {
		return cell;
	}
	cell = 2;
	return read;
}
record(captures()());
class Base {
	constructor() {
		record("base");
	}
}
class Child extends (record("heritage"), Base) {
	static value = (record("static"), 1);
	constructor() {
		super();
		record("child");
	}
}
new Child();
class Self {
	static read = function () {
		return Self;
	};
}
record(Self.read() === Self);
function pinned() {
	var retained = 4;
	eval("log.push(retained)");
	return retained;
}
pinned();
function comments() {
	var retained = 5;
	/*! retained return */
	return retained;
}
comments();
console.log(log.join("|"));
