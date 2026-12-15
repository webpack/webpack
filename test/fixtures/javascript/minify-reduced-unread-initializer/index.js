function f() {
	const value = (() => {
		read();
		return 1;
	})();
	function read() { console.log(value); }
	return value;
}
try {
	f();
} catch (error) {
	console.log(error.name);
}
