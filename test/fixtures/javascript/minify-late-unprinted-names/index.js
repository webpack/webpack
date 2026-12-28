function make(value) {
	const dead = function named() { return value; };
	const effect = console.log("keep", value);
	return function live() { return value + 1; };
}
console.log(make(2)(), make(4)());
