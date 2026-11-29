var a = 1;
L: do {
	var x = --a;
} while (0);
console.log(a, x);
