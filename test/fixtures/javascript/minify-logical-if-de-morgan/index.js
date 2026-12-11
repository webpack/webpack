var log = [];
function foo(tag) {
	log.push(tag);
}
function both(a, b, c) {
	if ((!a || !b) && c) foo("both");
}
function pairs(a, b, c, d) {
	if ((!a || !b) && (c || d)) foo("pairs");
}
function equal(a, b, c) {
	if (!a || b === c) foo("equal");
}
function chained(x, y, f, h) {
	if (x && (y === 2 || !f()) && (y === 3 || !h())) foo("chained");
}
var values = [0, 1, null, "", 2];
values.forEach(function (a) {
	values.forEach(function (b) {
		both(a, b, b);
		pairs(a, b, a, b);
		equal(a, b, a);
		chained(a, b, function () {
			return a;
		}, function () {
			return b;
		});
	});
});
console.log(log.join());
