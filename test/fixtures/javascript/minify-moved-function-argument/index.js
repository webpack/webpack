(function () {
	function assign(target, key, value) {
		target[key] = value;
	}
	function copy(target, source, keys) {
		keys.forEach(function (key) {
			assign(target, key, source[key]);
		});
		return target;
	}
	console.log(copy({}, { a: 1, b: 2 }, ["a", "b"]));
})();
