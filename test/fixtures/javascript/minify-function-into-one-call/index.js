var log = [];
// Read once in a function called once, through another called once, a
// function moves to its read.
(function () {
	function micro(value) {
		return value + "000";
	}
	function formats(prefix) {
		var table = { f: micro, p: prefix };
		return table;
	}
	function locale(prefix) {
		log.push(formats(prefix).f(prefix.length));
	}
	locale("x");
})();
// Called twice, each call would make the function again.
(function () {
	function shared(value) {
		return value;
	}
	function make() {
		return { read: shared };
	}
	function twice() {
		log.push(make().read === make().read);
	}
	twice();
})();
console.log(log.join());
