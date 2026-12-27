(function () {
	const source = function () { return 42; };
	function read() {
		return source;
	}
	const target = read();
	console.log(target(), read()());
})();
