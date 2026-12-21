function keep() {
	var v = (console.log("prefix"), 7);
	for (var k in v || {}) console.log(k);
}
keep();
