var log = [];
var folded = (function (value) {
	if (1) return pass(value);
	value = 1;
	function pass(taken) {
		log.push(taken);
		return taken;
	}
})(1);
var kept = (function (value) {
	var held;
	if (1) return log.push("kept"), pass(2, value);
	value = 3;
	function pass(first, taken) {
		held = first;
		return taken;
	}
})("value");
console.log(folded, kept, log.join());
