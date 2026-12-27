function values(p) {
	"use strict";
	var a = p + 0,
		b = p + 10;
	return [a, a, b, b].join();
}
console.log(values(1));
