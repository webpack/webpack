function run() {
	var a = 100;
	var t = a++,
		b = t;
	return [a, b];
}
function wrap() {
	var a = 100;
	var b = a++;
	var t = b;
	return [a, t];
}
console.log(run(), wrap());
