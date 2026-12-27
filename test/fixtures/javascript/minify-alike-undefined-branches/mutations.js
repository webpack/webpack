var trace = [];
function complete(flag) {
	return flag ? void 5 : void 0;
}
function changed(flag) {
	return flag ? void 1 : void 0;
}
console.log(complete(1), complete(0), changed(0));
changed = function () {
	return 7;
};
console.log(changed(0));
var object = {
	get value() {
		trace.push("get");
		return 1;
	},
	set value(value) {
		trace.push("set:" + value);
	}
};
function getter() {
	object.value;
	return void 0;
}
console.log(getter());
object.value = 2;
console.log(trace.join("|"));
