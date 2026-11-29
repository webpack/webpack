var g = function () {
	console.log("g");
	return 0;
};
var f = function (v) {
	console.log("f", v);
};
(function (b) {
	var m = 0,
		n;
	if ((m = g())) {
		if ((n = b)) f(1);
		else f(2);
	} else f(2);
	console.log("m", m);
})(Math.random() < 2);
