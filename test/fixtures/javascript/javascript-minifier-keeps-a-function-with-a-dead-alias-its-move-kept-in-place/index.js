function outer(s, next) {
	let g = function () {
		return s;
	};
	let h = g;
	function build() {
		return g;
	}
	function prepare(s) {
		return [s, s, build()()];
	}
	return prepare(next());
}
console.log(outer(1, () => 2), outer(3, () => 4));
