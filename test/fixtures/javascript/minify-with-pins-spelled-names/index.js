var log = [];
function outer() {
	var o = { kept: 1 };
	var unused = {};
	function foo() {
		function notInUse() {
			return 24;
		}
		var alsoUnused = {};
		with (o) {
			var kept = kept + 1;
		}
		log.push(o.kept);
	}
	foo();
}
outer();
console.log(log.join());
