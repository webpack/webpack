var log = [];
function g(value) {
	log.push(value);
	return value;
}
// A label dropped in a branch prints what it holds, first or last.
function first(a) {
	if (a) {
		x: g(1);
		g(2);
	} else g(3);
}
function last(a) {
	if (a) {
		g(4);
		x: {
			g(5);
			g(6);
		}
	} else g(7);
}
function nested(a) {
	if (a) {
		x: y: {
			g(8);
			g(9);
		}
	} else g(10);
}
// A block of a label opening with another label opens with what it holds.
function deep(a) {
	if (a) {
		g(14);
		x: {
			y: {
				g(15);
				g(16);
			}
			g(17);
		}
	} else g(18);
}
function leading(a) {
	if (a) {
		x: {
			y: {
				g(19);
				g(20);
			}
		}
		g(21);
	} else g(22);
}
// A branch ending in a `return` joins the one expression a label holds.
function exits(a) {
	if (a) {
		x: {
			y: g(23);
		}
		return g(24);
	}
	return g(25);
}
function statement(a) {
	if (a) {
		g(11);
		x: g(12);
	}
	g(13);
}
// A function or class a `return` or `throw` gives is written to nothing.
function returned(s) {
	s = function () {
		return g(14);
	};
	return s;
}
function thrown(s) {
	s = class {};
	throw s;
}
for (var a = 0; a < 2; a++) {
	first(a);
	last(a);
	nested(a);
	statement(a);
	deep(a);
	leading(a);
	exits(a);
	returned(a)();
	try {
		thrown(a);
	} catch (e) {
		g(typeof e);
	}
}
console.log(log.join());
