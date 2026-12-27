function values(p) {
	var a = p + 0,
		b = p + 10;
	return [a, , a, b].join();
}
console.log(values(1));
