var scalar = function (value) {
	return arguments[0] + (this ? this.label || 0 : 0);
};
var object = { label: 4, method: scalar };
console.log(object.method(3), scalar.call({ label: 8 }, 2));
var make = function (value) {
	this.value = value;
	return new.target ? this : value;
};
console.log(new make(5).value);
var observed = function () {
	try {
		return typeof observed.caller;
	} catch (error) {
		return error.name;
	}
};
console.log(observed());
var retained = (value) => retained.name + ":" + value;
console.log(retained(6));
