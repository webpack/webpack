function infiniteInput() {
	console.log("input");
	return Infinity;
}
console.log(-infiniteInput());
var holder = {
	get call() {
		console.log("getter");
		return infiniteInput;
	}
};
console.log(-holder.call());
console.log(-holder[(console.log("key"), "call")]());
var value = {
	valueOf: function () {
		console.log("valueOf");
		return 3;
	}
};
console.log(-((value / 0) * 2));
function later(first = -((second / 0) * 2), second = 3) {
	return first;
}
try {
	console.log(later());
} catch (error) {
	console.log(error.name);
}
try {
	console.log(-((console.log("prefix"), 3 / 0) * 2));
	throw Error("sentinel");
} catch (error) {
	console.log(error.message);
} finally {
	console.log("finally");
}
