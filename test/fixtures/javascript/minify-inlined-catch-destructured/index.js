function report(unused) {
	(function () {
		try {
			throw [1, 2];
		} catch ([first, second]) {
			console.log(first, second);
		}
	})();
}
report();
