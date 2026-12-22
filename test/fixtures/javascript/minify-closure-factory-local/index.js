function factory(Target) {
	var saved = [3].pop();
	return function invoke(value) {
		return Target(saved, value);
	};
}
var run = (function (offset) {
	console.log(add.length);
	var wrapped = factory(add);
	function add(left, right) {
		return left + right + offset;
	}
	return wrapped;
})(1);
console.log(run(2), run(4));
