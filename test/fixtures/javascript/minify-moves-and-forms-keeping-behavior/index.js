var log = [];
// A function called before a value it reads is set.
function early(x) {
	{
		let x = 1;
		later();
	}
	var made = function () {};
	function later() {
		log.push(x, typeof made);
	}
}
// A function whose only call is its own, or one in a cycle.
function cycles() {
	var held = function () {};
	function self() {
		log.push(held);
		self();
	}
	function first() {
		log.push(held);
		second();
	}
	function second() {
		first();
	}
	return 1;
}
// A write of `arguments[0]` sets the parameter an alias copied.
function aliased(value) {
	const copy = value;
	arguments[0] = 2;
	return copy;
}
var target = {};
function tested(make, use) {
	if (!!(target.y = make())) use();
}
early(5);
log.push(cycles(), aliased(1));
tested(
	() => 1,
	() => log.push("used")
);
log.push(target.y, typeof new (function () {
	return 1;
})());
console.log(log.join());
