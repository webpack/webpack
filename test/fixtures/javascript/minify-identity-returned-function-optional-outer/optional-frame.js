const forward = (value) => value;
console.log(
	forward(function named(value) {
		return named.name + ":" + value;
	})?.(1)
);
console.log(
	forward(function (value) {
		return arguments.length;
	})?.(1)
);
console.log(
	forward(function () {
		return typeof new.target;
	})?.()
);
