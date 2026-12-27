function values(p) {
	var a = p + "a",
		b = p + "b";
	return [a, a, b, b].join();
}
console.log(values(1));
