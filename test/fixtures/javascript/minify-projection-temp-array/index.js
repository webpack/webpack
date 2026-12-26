function run() {
	var temporaryResult = JSON.parse("[2,3]"),
		a = temporaryResult[0],
		b = temporaryResult[1];
	return a + b;
}
console.log(run(), run());
