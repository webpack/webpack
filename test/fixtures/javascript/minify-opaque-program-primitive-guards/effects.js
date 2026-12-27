const id = (value) => value;
var events = [];
var receiver = {
	get print() {
		events.push("get");
		return function (value) {
			events.push(this === receiver ? "receiver" : "lost");
			return value;
		};
	}
};
console.log(receiver.print(id((value) => value + 1)(1)), events.join(","));
function inside(value) {
	return console.log(id((part) => part + 1)(value));
}
inside(2);
console.log(
	id(function (value) {
		return arguments[0] + 1;
	})(2)
);
console.log(
	id(function (value) {
		return eval("value + 1");
	})(2)
);
console.log(
	id(function (value = 2) {
		return value + 1;
	})()
);
console.log(
	id(function (...values) {
		return values.length;
	})(1, 2)
);
console.log(
	id(function ({ value }) {
		return value + 1;
	})({ value: 2 })
);
console.log(
	id(function (value) {
		value++;
		return value + 1;
	})(2)
);
console.log(id((value) => value + 1)(...[]));
console.log(id((value) => value + 1)(2, console.log("extra")));
console.log("after");
