var target = {
	name: "target",
	read: function () {
		return this === undefined || this === globalThis ? "unbound" : this.name;
	}
};
function unbound(object) {
	let method = object.read;
	return (0, method)();
}
function bound(object) {
	let method = object.read;
	return object.read() + "," + (0, method)();
}
console.log(unbound(target), bound(target));
