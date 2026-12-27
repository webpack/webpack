function values(p) {
	var a = p + 0,
		b = p + 10;
	try {
		throw new Error("written exact message");
	} catch (e) {
		console.log(e.name, e.message);
	}
	return [a, a, b, b].join();
}
console.log(values(1));
