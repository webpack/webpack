var f = function (v) {
	console.log("f", v);
};
function run(x, a) {
	switch (x) {
		case 1:
			if (a) return f(1);
			else f(2);
	}
	f(3);
}
run(1, 0);
run(1, 1);
run(2, 0);
run(2, 1);
