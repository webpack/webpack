function pick(test, object) {
	if (test) object.x = object.y;
	return object;
}
var object = {
	get y() {
		console.log("read");
		return 7;
	},
	set x(value) {
		console.log("write", value);
	}
};
console.log(pick(false, object) === object, pick(true, object) === object);
