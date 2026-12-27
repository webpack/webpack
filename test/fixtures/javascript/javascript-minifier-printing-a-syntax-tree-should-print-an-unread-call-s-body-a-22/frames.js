function values(p) {
	var a = p + 0,
		b = p + 10;
	return [a, a, b, b, arguments.length].join();
}
console.log(values(1));
function name() {
	var a = 1,
		b = 11;
	return [a, b, name.name].join();
}
console.log(name());
