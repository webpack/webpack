function outer() {
	var value = false;
	function read() {
		return value ? "ok" : "fail";
	}
	var value = true;
	return read();
}
console.log(outer());
