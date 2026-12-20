function classify(value) {
	function odd(n) {
		return n === 0 ? false : even(n - 1);
	}
	function even(n) {
		return n === 0 ? true : odd(n - 1);
	}
	function unusedA() {
		return unusedB();
	}
	function unusedB() {
		return unusedA();
	}
	return [even(value), odd(value)];
}
console.log(classify(4), classify(3));
