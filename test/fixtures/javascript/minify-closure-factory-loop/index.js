function factory(Target) {
	var saved = values.shift();
	return function invoke() {
		return Target(saved);
	};
}
var values = [1, 2];
var calls = (function () {
	var list = [];
	console.log(double.length);
	while (values.length) {
		var wrapped = factory(double);
		list.push(wrapped);
	}
	function double(n) {
		return n * 2;
	}
	return list;
})();
console.log(calls[0](), calls[1]());
