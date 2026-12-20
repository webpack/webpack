function retained(n, unused) {
	if (n) return retained(n - 1);
	return function () {
		return retained.name + ":" + n++;
	};
}
var closure = retained(2);
console.log(closure(), closure());
