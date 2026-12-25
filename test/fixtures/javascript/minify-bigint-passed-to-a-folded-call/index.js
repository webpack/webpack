// Arithmetic mixing a BigInt with a number throws, nobody reading what it gives.
const names = [];
function attempt(run) {
	try {
		run();
		names.push("none");
	} catch (error) {
		names.push(error.name);
	}
}
attempt(() => {
	((a, b) => a >>> b)(1n, 1);
});
attempt(() => {
	((a, b) => a >>> b)(1n, 1n);
});
attempt(() => {
	((a, b) => a - b)(1n, 1);
});
attempt(() => {
	((a, b) => a * b)(1, 1n);
});
attempt(() => {
	((a) => +a)(1n);
});
attempt(() => {
	((a) => ((b) => b - 1)(a))(1n);
});
function shift(a, b) {
	return a >>> b;
}
attempt(() => {
	shift(1n, 1);
});
// Neither a comparison nor two of one kind throws.
attempt(() => {
	((a, b) => a < b)(1n, 2);
});
attempt(() => {
	((a, b) => a - b)(1n, 2n);
});
console.log(names.join());
