var trace = [];
function record(value) {
	trace.push(value);
	return value;
}
var object = {
	value: 7,
	get read() {
		trace.push("get");
		return 8;
	},
	method() {
		return this && this.value;
	}
};
var chosen = (function () {
	return (record("callee"), object.method);
})();
console.log(chosen());
console.log(
	delete (function () {
		return (record("delete"), object.read);
	})()
);
try {
	console.log(
		typeof (function () {
			return (record("typeof"), missing);
		})()
	);
} catch (error) {
	console.log(error.name, error.message);
}
function tag(parts) {
	return parts[0] + ":" + (this === undefined);
}
console.log(
	(function () {
		return (record("tag"), tag);
	})()`ok`
);
function C() {
	this.value = 9;
}
console.log(
	new ((function () {
		return (record("new"), C);
	})())().value
);
console.log(
	(function (unused) {
		return (record("body"), 3);
	})(record("arg"))
);
console.log(
	(function () {
		return /*! tail */ (record("comment"), 4);
	})()
);
console.log(trace.join(","), "after");
