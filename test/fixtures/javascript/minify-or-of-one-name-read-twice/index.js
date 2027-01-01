(function () {
	function call(f) {
		return f(1);
	}
	function read(key) {
		console.log(key);
		let value = call((item) => {});
		return value || value || null;
	}
	console.log(read(null) === null);
})();
console.log(
	(function () {
		let value = Math.abs(-3);
		return value && value && 4;
	})()
);
