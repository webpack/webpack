function values(p) {
	var a = p + 0,
		b = p + 10;
	return [a, a, b, b].join();
}
var answer = values(1);
console.log(answer);
