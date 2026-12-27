try {
	var foo = console.log,
		x = 2,
		c = 3;
	foo(x + 4 + "b", c + "z");
} catch (error) {
	console.record(error.name, error.message);
}
