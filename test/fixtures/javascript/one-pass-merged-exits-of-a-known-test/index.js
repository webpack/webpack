var f = function (v) {
	console.log("f", v);
};
(function (a) {
	var F = false;
	if (!a) return;
	if (!F) return;
	f(9);
})(Math.random() < 2);
(function (a, b) {
	if (!a) return;
	if (!(b && false)) return;
	f(8);
})(Math.random() < 2, 1);
console.log("end");
