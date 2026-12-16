var holder = {
	name: "holder",
	read() {
		return this === undefined ? "unbound" : this.name;
	}
};
var empty = {};
function call(object) {
	let method;
	return (method = object.read) == null ? void 0 : method();
}
function member(object) {
	let method;
	return (method = object.read) == null ? void 0 : method.name;
}
console.log(call(holder), call(empty), member(holder), member(empty));
