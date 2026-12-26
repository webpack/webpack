function outer() {
	var value = false;
	function read() {
		return value ? "ok" : "fail";
	}
	var value = JSON.stringify([read(), value]);
	console.log(value);
}
outer();
outer();
