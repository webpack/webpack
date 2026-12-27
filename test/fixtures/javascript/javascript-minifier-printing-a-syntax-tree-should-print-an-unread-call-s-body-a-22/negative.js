function values(p) {
	var a = p - 10,
		b = p - 2;
	return [a, a, b, b].join();
}
console.log(values(1));
