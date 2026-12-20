var unused = function () {
	for (let key in { value: 1 }) console.log("body", key);
	try {
		console.log("try");
	} catch (error) {
		console.log(error.name);
	}
}();
function folded(value) {
	var inner = (function () {
		console.log("first");
		return console.log("second");
	})({});
	return value;
}
console.log("done", folded(1), folded(2));
