var trace = [];
function complete(flag) {
	return flag ? void 5 : void 0;
}
function partial(flag) {
	return flag ? void 3 : void 0;
}
function mark(value) {
	trace.push("mark:" + value);
	return value;
}
function effect(value) {
	trace.push("effect:" + value);
	return void 0;
}
console.log(complete(1), complete(0));
console.log(partial(mark(1)), partial(0), effect(2), trace.join("|"));
