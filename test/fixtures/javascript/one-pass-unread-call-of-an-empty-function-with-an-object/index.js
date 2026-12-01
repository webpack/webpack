var c = 5;
function run(k) {
	function f() {}
	return function () {
		k && f({ a: ((c = k), 0) });
		k || f([(c = -k)]);
	};
}
run(0)();
console.log(c);
run(2)();
console.log(c);
