function outer() {
	console.log("before");
	var value = "first";
	function read() {
		return value;
	}
	var value = "second";
	return read();
}
console.log(outer());
