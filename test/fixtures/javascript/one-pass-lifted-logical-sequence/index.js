function test(a, b) {
	if ((console.log(a), b) && console.log(b)) console.log("then");
	while ((console.log(a), --b) || console.log(0)) console.log(b);
	for (; (console.log(a), b) ?? console.log(1); ) b = null;
	return (console.log(a), b) && a;
}
console.log(test(1, 2), test(0, 1));
