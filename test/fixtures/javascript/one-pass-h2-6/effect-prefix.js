console.record("before");
var foo = console.log,
	x = 2,
	c = 3;
foo(x + 4 + "b", c + "z");
