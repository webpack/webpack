(function () {
	var log = [];
	function something() {
		log.push("something");
		return "value";
	}
	function forwardRef() {
		return something();
	}
	function Test() {
		return "Test";
	}
	const wrapped = forwardRef(Test);
	console.log(wrapped, log.join());
})();
