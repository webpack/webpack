function check(actual, expected) {
	console.log(actual === expected);
}
check((1.2345e27).toPrecision(19), "1.234499999999999962e+27");
check((-1.2345e27).toPrecision(20), "-1.2344999999999999618e+27");
check((1e-21).toPrecision(21), "9.99999999999999907537e-22");
