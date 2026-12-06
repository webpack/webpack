(function () {
	function allow(value) {
		return true;
	}
	function report(value) {
		try {
			var allowed = allow(value);
			if (allowed === false) return;
			console.log(value);
		} catch (error) {
			console.log("caught");
		}
	}
	report("logged");
	report("again");
})();
