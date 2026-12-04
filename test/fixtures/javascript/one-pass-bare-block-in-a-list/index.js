var log = [];
function run(make, sink) {
	function assigned() {
		var value;
		value = make();
		{
			sink(value);
		}
	}
	function declared() {
		var value = make();
		{
			sink(value + 1);
		}
	}
	function caught() {
		var e;
		try {
			throw new Error("x");
		} catch (error) {
			e = error;
			{
				sink(e.message);
			}
			return null;
		}
	}
	assigned();
	declared();
	caught();
}
function scoped() {
	{
		function inner() {
			return "inner";
		}
	}
	return typeof inner;
}
run(
	function () {
		log.push("made");
		return log.length;
	},
	function (value) {
		log.push(value);
	}
);
console.log(scoped(), log);
