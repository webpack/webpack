function show(value) {
	return function () {
		console.log(arguments.length, new.target, this === undefined);
	}();
}
function read(value) {
	return function () {
		console.log(eval("arguments.length"));
	}();
}
function run(value) {
	return function () {
		console.log(value);
	}();
}
console.log(show.call({}, 2), read(1), run(3));
