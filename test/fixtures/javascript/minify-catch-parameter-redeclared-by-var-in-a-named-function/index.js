var b = 10;
function x() {
	return 1;
}
var q = (function e() {
	try {
		--b;
		throw 0;
	} catch (e) {
		var e = x();
		console.log(e);
	}
})();
console.log(b);
