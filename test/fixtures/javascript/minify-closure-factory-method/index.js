function factory(Target) {
	var saved = [3].pop();
	return function invoke() {
		return Target(saved, this.x);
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
console.log(run.call({ x: 2 }), run.call({ x: 4 }));
