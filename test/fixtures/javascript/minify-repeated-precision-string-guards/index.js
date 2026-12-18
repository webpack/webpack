function check(actual, expected) {
	console.log(actual, expected);
}
check((1.2345e27).toPrecision(19), "different");
var expected = "1.234499999999999962e+27";
check((1.2345e27).toPrecision(19), expected);
check((1.2345e27).toPrecision(19), "1.234499999999999962e+27", "third");
function shadow(Number) {
	check(Number.toPrecision(19), "1.234499999999999962e+27");
}
shadow({ toPrecision() { console.log("custom"); return "custom"; } });
