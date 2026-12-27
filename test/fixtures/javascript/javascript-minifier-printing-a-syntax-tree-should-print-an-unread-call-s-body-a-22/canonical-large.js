function values(p) {
	var a = p + 0,
		b = p + 1;
	return [a, a, a, a, a, b, b, b, b, b].join();
}
console.log(values(1000000));
