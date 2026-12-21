(function () {
	function show(value) {
		return function () {
			console.log(value);
		}();
	}
	for (var key in { first: 1, second: 2 }) show(key);
})();
