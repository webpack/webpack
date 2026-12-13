(() => {
	const calls = [];
	const check = (name, result) => () => (calls.push(name), result);
	const value = () => (calls.push("value"), calls.length);
	function two(first, second) {
		if (first()) return value();
		if (second()) return value();
		return value();
	}
	function three(first, second, third) {
		if (first()) return value();
		if (second()) return value();
		if (third()) return value();
		return value();
	}
	function mixed(first, second, third) {
		if (first()) return value();
		if (second()) return value();
		if (third()) return calls.length * 10;
		return value();
	}
	function nullish(first, second, third) {
		if (first()) return value();
		if (!(second() ?? third())) return value();
		return value();
	}
	console.log(
		nullish(check("l", 0), check("m", null), check("n", 0)),
		two(check("a", 0), check("b", 1)),
		three(check("c", 1), check("d", 0), check("e", 0)),
		mixed(check("f", 1), check("g", 0), check("h", 1)),
		mixed(check("i", 0), check("j", 0), check("k", 1)),
		calls.join()
	);
})();
