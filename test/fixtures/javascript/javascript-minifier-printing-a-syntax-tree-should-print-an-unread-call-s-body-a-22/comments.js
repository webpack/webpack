function values(p) {
	var a = p + 0,
		b = p + 10;
	return [/*! keep owned join */ a, a, b, b].join();
}
console.log(values(1));
