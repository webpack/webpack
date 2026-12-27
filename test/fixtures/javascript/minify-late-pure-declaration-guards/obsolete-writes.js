var trace = [];
function mapped(value) {
	var value = 7;
	var value = 9;
	return arguments[0];
}
function captured() {
	var cell = 1;
	var cell = 2;
	return function () {
		return cell;
	};
}
function effect() {
	var value = (trace.push("initializer"), 1);
	var value = 2;
	return 4;
}
function barrier() {
	var obsolete = 0;
	obsolete = 1;
	("use strict");
	return this === undefined;
}
console.log(mapped(3), captured()(), effect(), barrier(), trace.join("|"));
