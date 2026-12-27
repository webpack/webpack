const identity = (value) => value;
identity(async function (unused) {
	return arguments[0];
})(3).then((value) => console.log("async", value));
console.log(
	"generator",
	identity(function* (unused) {
		yield arguments[0];
	})(4).next().value
);
console.log(
	"notice",
	identity(function (unused) {
		/*! retained body */ return arguments[0];
	})(5)
);
console.log(
	"parameter",
	identity(function (/*! retained parameter */ unused) {
		return arguments[0];
	})(6)
);
