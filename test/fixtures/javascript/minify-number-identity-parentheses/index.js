function numbers(value, other) {
	return [(value | 0) * 1, (value >>> 0) / 1, ((value & 1) * 1) + other,
		3 * ((value | 0) * 1), ((value | 0) * 1).toFixed(1), (+value * 1) ** 2];
}
console.log(numbers(-3, 7));
console.log(numbers({ valueOf: function () { console.log("convert"); return 4; } }, 2));
try { console.log(numbers(1n, 2)); } catch (error) { console.log(error.name); }
function converted(value) { return +value * 1; }
console.log(typeof converted("3"), converted("3"));
console.log(typeof converted({ valueOf: function () { return 4; } }));
function nested(value) { return 1 * value / 1; }
console.log(typeof nested("3"), nested("3"));
console.log(typeof nested({ valueOf: function () { return 4; } }));
