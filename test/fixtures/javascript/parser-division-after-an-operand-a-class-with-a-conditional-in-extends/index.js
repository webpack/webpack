var A = [class {}, class {}];
var q = 1;
var g = 2;
var x = 3;
var r = class extends A[q ? 0 : 1] {} / g / x;
var s =
	class X extends A[q ? 0 : 1] {
		m() {
			return q ? 1 : 2;
		}
	} /
	g /
	x;
var o = { function: 1, class: 2 };
var t = q ? o.function / g : o.class / x;
class Y extends A[q ? 0 : 1] {}
/x/g.test("x");
