let left = 2;
function next() {
	return left-- > 0;
}
(function () {
	while (next());
	function run() {
		console.log("unused");
	}
})();
(function () {
	(function () {
		console.log("two");
		while (run());
	})();
	function run() {
		console.log("run");
	}
})();
console.log(left);
