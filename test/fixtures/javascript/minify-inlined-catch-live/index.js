function report(value) {
	(function () {
		try {
			throw 1;
		} catch (error) {
			console.log(error, value);
		}
	})();
}
report(42);
