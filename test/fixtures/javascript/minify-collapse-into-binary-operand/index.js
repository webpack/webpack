var calls = 0;
function next() {
	return ++calls;
}
function endOf(unit) {
	var time, dividend;
	time = next();
	time += 100 - ((dividend = time + 100), ((dividend % 100) + 100) % 100) - 1;
	return unit + time;
}
var box = {
	f: function () {
		return this === box;
	}
};
function rest(a) {
	var d, e;
	return [
		a - ((d = next()), d - 1),
		a + ((e = next()), e) + e,
		a * ((d = next()), d.toString()),
		a - ((d = [next()]), d.length),
		((d = box), d.f)(),
		a - ((d = { x: next() }), d.x * 2),
		a - ((d = next()), d - 1) + d
	];
}
console.log(endOf("t"), rest(10).join(), calls);
