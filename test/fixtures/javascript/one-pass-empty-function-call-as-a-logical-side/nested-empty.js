var state = 1,
	events = [];
function record(value) {
	events.push(value);
}
function run(value) {
	function empty(next) {}
	function another(other) {}
	value >= 0 && empty(((state = 0), 0));
	value || empty((state = 2));
	value ? empty((state = 3)) : 0;
	value && empty(record("a"));
	value && another(record("b"));
	return state;
}
console.log(run(0), run(2), events);
