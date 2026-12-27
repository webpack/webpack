(function () {
	try {
		throw [1, 2];
	} catch ([b, d]) {
		console.log(b, d);
	}
	function d() {}
})();
