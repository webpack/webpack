const forward = (value) => value;
var object = {
	value: 7,
	method(value) {
		return this.value + value;
	}
};
console.log(forward(object.method)?.call({ value: 2 }, 3));
try {
	console.log(forward(object.method)?.(1));
} catch (error) {
	console.log(error.name);
}
