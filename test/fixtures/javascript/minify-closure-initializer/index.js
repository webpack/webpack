function makeCounter() {
	return (function () {
		const state = [0];
		return function () {
			return ++state[0];
		};
	})();
}
const first = makeCounter();
const second = makeCounter();
console.log(first(), first(), second(), first.name);

const assign = (function () {
	const state = [];
	return function () {
		state = [];
	};
})();
try {
	assign();
} catch (error) {
	console.log(error.name);
}
