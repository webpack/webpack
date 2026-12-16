function choose(b, c, d, e) {
	return b ? (c | +d) !== 0 : (d | +e) !== 0;
}
console.log(choose(true, 1, 0, 0), choose(false, 1, 0, 0));
function other(b, c, d) {
	return b ? (c | d) !== 0 : (d | c) !== 0;
}
console.log(other(true, 0n, 0n));
console.log(other(false, 1n, 0n));
