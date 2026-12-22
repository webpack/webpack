function use(value) {
	console.log(value);
}
console.mapped = function (callback, index) {
	var args = arguments;
	index.valueOf = function () {
		args[0] = use;
	};
	return index;
};
function run(a) {
	// Its alias prints as `a`, whatever the function before it wrote.
	var kept = a;
	use(kept);
	use(kept + 1);
	{
		let kept = "shadow";
		use(kept);
	}
}
run(1);
run(console.mapped(use, {}) > 0);
